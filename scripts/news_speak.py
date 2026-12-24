#!/usr/bin/env python3
"""Read-aloud audio for the football stories, in the warm American storyteller voice (Kokoro, voice af_heart).
Kokoro is free and open (Apache-2.0) and runs on an ordinary computer, no account or key.

Setup, once:
    python3 -m venv ~/kokoro && ~/kokoro/bin/pip install kokoro-onnx soundfile
    curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
    curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
    (ffmpeg must be installed; set KOKORO_MODEL and KOKORO_VOICES to where the two files are)

Every story page that has no audio yet (writes app/src/main/assets/audio/... and news/audio-manifest.json):
    ~/kokoro/bin/python scripts/news_speak.py news/content app/src/main/assets/audio
One daily story (a JSON file with "title" and "story"), printing its length in seconds:
    ~/kokoro/bin/python scripts/news_speak.py --story story.json --out story.mp3
"""
import json, glob, os, re, sys, subprocess, time
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def two(n):
    if n < 20: return ONES[n]
    return TENS[n // 10] + ("" if n % 10 == 0 else "-" + ONES[n % 10])
def year(n):
    if 2000 <= n <= 2009: return "two thousand" + ("" if n == 2000 else " and " + ONES[n - 2000])
    hi, lo = divmod(n, 100)
    if lo == 0: return two(hi) + " hundred"
    if lo < 10: return two(hi) + " oh " + ONES[lo]
    return two(hi) + " " + two(lo)
def speakable(t):
    t = t.replace("&", " and ").replace("–", "-").replace("—", ", ")
    t = re.sub(r"(?<=\d)\s*-\s*(?=\d)", " to ", t)          # 4-2, 2004-2021, 2024-25
    t = re.sub(r"(?<![\d,.])(1[1-9]\d\d|20\d\d)(?!\d|,\d)", lambda m: year(int(m.group(1))), t)
    t = re.sub(r"(?<=\bto )(\d\d)\b(?= season)", lambda m: two(int(m.group(1))), t)
    return re.sub(r"\s+", " ", t).strip()

def items(CONTENT):
    for f in sorted(glob.glob(os.path.join(CONTENT, "players", "*.json"))):
        d = json.load(open(f)); yield "players/" + d["slug"], [d["name"] + "."] + d["story"]
    for f in sorted(glob.glob(os.path.join(CONTENT, "world-cup", "*.json"))):
        d = json.load(open(f))
        if d.get("slug") == "index": yield "world-cup/index", ["The story of the World Cup."] + d["story"]
        else: yield "world-cup/" + str(d["year"]), ["The " + str(d["year"]) + " World Cup, in " + d["host"] + "."] + d["story"]
    for f in sorted(glob.glob(os.path.join(CONTENT, "awards", "*.json"))):
        d = json.load(open(f)); yield "awards/" + d["slug"], d["story"]

def speak(k, paras):
    parts = []; sr = 24000
    for i, p in enumerate(paras):
        s, sr = k.create(speakable(p), voice="af_heart", speed=0.94, lang="en-us")
        parts.append(s); parts.append(np.zeros(int(sr * (0.9 if i == 0 else 0.55)), dtype=s.dtype))
    return np.concatenate(parts), sr

def to_mp3(audio, sr, mp3):
    wav = mp3[:-4] + ".wav"; sf.write(wav, audio, sr)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ac", "1", "-b:a", "48k", mp3], check=True); os.remove(wav)

if __name__ == "__main__":
    k = Kokoro(os.environ.get("KOKORO_MODEL", "kokoro-v1.0.onnx"), os.environ.get("KOKORO_VOICES", "voices-v1.0.bin"))
    if sys.argv[1] == "--story":
        d = json.load(open(sys.argv[2], encoding="utf-8")); out = sys.argv[sys.argv.index("--out") + 1]
        audio, sr = speak(k, [d["title"] + "."] + d["story"]); to_mp3(audio, sr, out)
        print(round(len(audio) / sr, 1)); sys.exit(0)
    CONTENT, OUT = sys.argv[1], sys.argv[2]
    only = set(sys.argv[3:])
    manifest_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "news", "audio-manifest.json")
    manifest = json.load(open(manifest_path)) if os.path.exists(manifest_path) else {}
    for key, paras in items(CONTENT):
        if only and key not in only: continue
        mp3 = os.path.join(OUT, key + ".mp3")
        if os.path.exists(mp3) and not only: continue
        os.makedirs(os.path.dirname(mp3), exist_ok=True)
        t0 = time.time(); audio, sr = speak(k, paras); to_mp3(audio, sr, mp3)
        manifest[key] = round(len(audio) / sr, 1)
        json.dump(manifest, open(manifest_path, "w"), indent=1)
        print(key, manifest[key], "s in", round(time.time() - t0), "s", flush=True)
