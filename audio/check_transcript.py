"""Listen-back check for narration clips: transcribe each clip with Gemini and flag lines where the
voice said something that isn't in the script (for example a "[long pause]" cue read out loud).

  python3 audio/check_transcript.py --lesson normal --lang en     # one lesson
  python3 audio/check_transcript.py --all --lang en               # every lesson with Google clips

Writes review/<lesson>/<lang>/transcript-check.json and prints the flagged clips. Exit code 1 if any
clip is flagged. The API key is added by the network proxy; this script never reads it.
"""
from __future__ import annotations

import argparse
import base64
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = "gemini-3.8-flash"
API = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
PROMPT = ("Transcribe this narration exactly, word for word, including any words that sound like stage "
          "directions or bracketed instructions. Output only the transcript, nothing else.")
# Words a TTS model may read out from markup or the style tag ([clear, warm, calm teacher]);
# a line is only flagged if its script doesn't contain the word.
SUSPECT = re.compile(r"\b(pause|pauses|bracket|brackets|teacher)\b", re.I)


def _wav16k(path: Path) -> bytes:
    return subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-i", str(path), "-ac", "1", "-ar", "16000", "-f", "wav", "-"],
                          capture_output=True, check=True).stdout


def transcribe(path: Path) -> str:
    return transcribe_wav(_wav16k(path))


def transcribe_wav(wav: bytes) -> str:
    """Transcript of WAV bytes (any rate; 16 kHz mono keeps the request small)."""
    body = {"contents": [{"parts": [{"text": PROMPT},
                                    {"inlineData": {"mimeType": "audio/wav", "data": base64.b64encode(wav).decode()}}]}],
            "generationConfig": {"temperature": 0}}
    req = urllib.request.Request(API.format(model=MODEL), data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                d = json.load(r)
            parts = (d.get("candidates") or [{}])[0].get("content", {}).get("parts")
            if not parts:  # an empty reply now and then: ask again
                time.sleep(3)
                continue
            return "".join(p.get("text", "") for p in parts).strip()
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 503) and attempt < 5:
                time.sleep(10 * (attempt + 1))
                continue
            raise SystemExit(f"Gemini error {e.code}: {e.read().decode(errors='replace')[:400]}")
    return ""  # no transcript after retries: flagged as words missing, so a person listens


def problems(heard: str, script: str) -> list[str]:
    """Reasons a clip looks wrong: markup words read out, or several extra words."""
    out = []
    if not SUSPECT.search(script):
        out += [f'said "{w}"' for w in SUSPECT.findall(heard)]
    surplus = len(_words(heard)) - len(_words(script))
    if surplus >= 3:
        out.append(f"{surplus} extra words")
    # A clipped start: the first word of the line is missing (skip numbers, which may be written as digits).
    sw, hw = _words(script), _words(heard)
    if sw and hw and sw[0].isalpha() and sw[0] not in NUMBER_WORDS and sw[0] != hw[0] and sw[0] not in hw[:2]:
        out.append(f'first word "{sw[0]}" missing')
    return out


NUMBER_WORDS = set("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen "
                   "sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred "
                   "thousand point".split())


def _words(s: str) -> list[str]:
    return re.findall(r"[a-z0-9]+", s.lower())


def check(lesson: str, lang: str) -> list[dict]:
    review = ROOT / "review" / lesson / lang
    cues = json.loads((review / "tts-input.json").read_text())["cues"]
    out, flagged = [], []
    for c in cues:
        wav = ROOT / "public" / "audio" / lang / lesson / "google" / f"{c['id']}.wav"
        heard = transcribe(wav)
        issues = problems(heard, c["text"])
        row = {"id": c["id"], "script": c["text"], "heard": heard, "issues": issues}
        out.append(row)
        if issues:
            flagged.append(row)
    (review / "transcript-check.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    return flagged


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--lesson")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--from", dest="start", help="with --all: start at this lesson (alphabetical)")
    ap.add_argument("--lang", default="en")
    a = ap.parse_args()
    lessons = sorted(p.parent.name for p in (ROOT / "public" / "audio" / a.lang).glob("*/google")) if a.all else [a.lesson]
    if a.start:
        lessons = [x for x in lessons if x >= a.start]
    bad = 0
    for lesson in lessons:
        if not (ROOT / "review" / lesson / a.lang / "tts-input.json").exists():
            print(f"{lesson}: no tts-input.json, skipped")
            continue
        flagged = check(lesson, a.lang)
        bad += len(flagged)
        print(f"{lesson}: {'OK' if not flagged else f'{len(flagged)} flagged'}", flush=True)
        for f in flagged:
            print(f"   {f['id']}: heard “{f['heard']}”")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
