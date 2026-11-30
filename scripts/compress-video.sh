#!/usr/bin/env bash
# Compress the training videos waiting in the queue: 720p H.264 MP4 with a poster frame.
# Runs in GitHub Actions (.github/workflows/compress-video.yml). It proves who it is
# to the site with GitHub's own signed token, so no password is stored anywhere.
# The repository is public: never print a token, a link or a file name here.
set -uo pipefail

SITE="${SITE:-https://kickademy.ca}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
PART=10485760   # 10 MiB, the site's part size

get_token() {
  if [ -n "${TEST_OIDC_TOKEN:-}" ]; then TOKEN="$TEST_OIDC_TOKEN"; return 0; fi
  TOKEN="$(curl -fs --retry 3 -H "Authorization: bearer ${ACTIONS_ID_TOKEN_REQUEST_TOKEN}" \
    "${ACTIONS_ID_TOKEN_REQUEST_URL}&audience=kickademy-videos" 2>/dev/null | jq -r .value)" || return 1
  echo "::add-mask::$TOKEN"
}

api() {   # api METHOD PATH [curl args...]
  local method="$1" path="$2"; shift 2
  curl -fs --retry 3 --retry-delay 2 -X "$method" -H "Authorization: Bearer $TOKEN" "$@" "$SITE$path" 2>/dev/null
}

finish() {   # finish ID JSON
  get_token && api POST "/api/jobs/$1/done" -H 'content-type: application/json' --data "$2" >/dev/null
}

process() {
  local id="$1" dir="$WORK/$1"
  mkdir -p "$dir"
  get_token || return 1
  api GET "/api/jobs/$id/source" -o "$dir/source" || { ERR="could not download the upload"; return 1; }

  if ! ffprobe -v error -select_streams v:0 -show_entries stream=codec_type -of csv=p=0 "$dir/source" 2>/dev/null | grep -q video; then
    ERR="this file is not a video"; return 2
  fi
  # iPhones film in HDR by default: turn it into normal colours, or it plays washed out
  local transfer vf
  transfer="$(ffprobe -v error -select_streams v:0 -show_entries stream=color_transfer -of csv=p=0 "$dir/source" 2>/dev/null | head -1)"
  vf="scale=w='if(gte(iw,ih),min(1280,iw),-2)':h='if(gte(iw,ih),-2,min(1280,ih))'"
  if [ "$transfer" = "arib-std-b67" ] || [ "$transfer" = "smpte2084" ]; then
    vf="zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,$vf"
  fi
  # at most 10 minutes, long side at most 1280, at most 30 frames a second
  if ! ffmpeg -nostdin -v error -y -hide_banner -i "$dir/source" -t 600 -map 0:v:0 -map '0:a:0?' \
      -vf "$vf,format=yuv420p" -fpsmax 30 \
      -c:v libx264 -preset veryfast -crf 26 -maxrate 2500k -bufsize 5000k -profile:v high \
      -c:a aac -b:a 96k -ac 2 -movflags +faststart "$dir/video.mp4" 2>"$dir/ffmpeg.log"; then
    ERR="this video could not be converted"; return 2
  fi
  rm -f "$dir/source"

  local duration width height at
  duration="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$dir/video.mp4" 2>/dev/null)"
  width="$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$dir/video.mp4" 2>/dev/null)"
  height="$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$dir/video.mp4" 2>/dev/null)"
  [[ "$duration" =~ ^[0-9]+(\.[0-9]+)?$ ]] || duration=0
  [[ "$width" =~ ^[0-9]+$ ]] || width=0
  [[ "$height" =~ ^[0-9]+$ ]] || height=0
  # the poster: a frame a little way in, else the first frame, else a plain dark card
  # (ffmpeg can finish without error yet write nothing, so check for the file each time)
  at="$(awk -v d="$duration" 'BEGIN { t = d / 3; if (t > 2) t = 2; printf "%.2f", t }')"
  ffmpeg -nostdin -v error -y -ss "$at" -i "$dir/video.mp4" -frames:v 1 -vf "scale=640:-2" -q:v 4 "$dir/poster.jpg" 2>/dev/null
  [ -s "$dir/poster.jpg" ] || ffmpeg -nostdin -v error -y -i "$dir/video.mp4" -frames:v 1 -vf "scale=640:-2" -q:v 4 "$dir/poster.jpg" 2>/dev/null
  [ -s "$dir/poster.jpg" ] || ffmpeg -nostdin -v error -y -f lavfi -i "color=c=0x14231B:s=640x360" -frames:v 1 -q:v 4 "$dir/poster.jpg" 2>/dev/null
  [ -s "$dir/poster.jpg" ] || { ERR="could not make a poster"; return 1; }

  get_token || return 1
  local upload parts n etag
  upload="$(api POST "/api/jobs/$id/video/start" | jq -r .uploadId)" || { ERR="could not start saving"; return 1; }
  split -b "$PART" -d -a 4 "$dir/video.mp4" "$dir/part." 2>/dev/null || { ERR="could not split the video"; return 1; }
  parts="[]"; n=0
  for f in "$dir"/part.*; do
    n=$((n + 1))
    [ $((n % 10)) -eq 0 ] && { get_token || return 1; }
    etag="$(api PUT "/api/jobs/$id/video/part/$n?upload=$upload" --data-binary "@$f" | jq -r .etag)" || { ERR="could not save the video"; return 1; }
    parts="$(jq -c --argjson n "$n" --arg e "$etag" '. + [{partNumber: $n, etag: $e}]' <<<"$parts")"
  done
  get_token || return 1
  api POST "/api/jobs/$id/video/complete" -H 'content-type: application/json' \
    --data "$(jq -cn --arg u "$upload" --argjson p "$parts" '{uploadId: $u, parts: $p}')" >/dev/null || { ERR="could not save the video"; return 1; }
  api PUT "/api/jobs/$id/poster" -H 'content-type: image/jpeg' --data-binary "@$dir/poster.jpg" >/dev/null || { ERR="could not save the poster"; return 1; }
  finish "$id" "$(jq -cn --argjson d "$duration" --argjson w "$width" --argjson h "$height" '{ok: true, duration: $d, width: $w, height: $h}')" \
    || { ERR="could not mark it ready"; return 1; }
  rm -rf "$dir"
  echo "A video is ready: $n part(s), ${duration%.*}s, ${width}x${height}."
}

command -v ffmpeg >/dev/null || { sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg >/dev/null; }

get_token || { echo "Could not get a sign-in token."; exit 1; }
JOBS="$(api POST /api/jobs/next | jq -r '.jobs[]')" || { echo "Could not reach the site."; exit 1; }
if [ -z "$JOBS" ]; then echo "Nothing waiting."; exit 0; fi

status=0
for id in $JOBS; do
  ERR=""
  process "$id"; rc=$?
  if [ "$rc" -eq 2 ]; then
    finish "$id" "$(jq -cn --arg e "$ERR" '{ok: false, error: $e}')" || true
    echo "A video could not be used: $ERR"
  elif [ "$rc" -ne 0 ]; then
    echo "A video will be retried next run: ${ERR:-unknown problem}"; status=1
  fi
  rm -rf "${WORK:?}/$id"
done
exit $status
