cd "$(dirname "$0")" && { bash build.sh; D=${1:-/home/claude/soccer-academy/app/src/main/assets/game/pitch-crew} && mkdir -p "$D" && cp public/* "$D"/; }
