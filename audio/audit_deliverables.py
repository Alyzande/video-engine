"""Audit the narration of finished videos against their scripts.

  python3 audio/audit_deliverables.py              # every deliverables/<N>/en/*.mp4
  python3 audio/audit_deliverables.py --only 12 23 # some of them

For each video, the whole soundtrack and the full script go to Gemini, which transcribes the audio
and lists every difference from the script: words added (e.g. instructions read aloud), missing,
changed or repeated, and wrong numbers. Formatting differences (digits vs words, punctuation,
-ise/-ize spelling) are ignored. Results go to review/audit/<N>-<lesson>.json and a summary is printed.
The API key is added by the network proxy; this script never reads it.
"""
from __future__ import annotations

import argparse
import base64
import json
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = "gemini-3.8-flash"
API = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
# Posting order (deliverables/<N>) → lesson folder.
ORDER = ["kmeans", "linreg", "gd", "pr", "dtree", "leak", "pca", "logreg", "scaling", "overfit", "knn", "forest",
         "cv", "cm", "gb", "neuron", "svm", "missing", "backprop", "nbayes", "encode", "optim", "normal", "roc", "cnn", "imbalance", "attention", "causation", "regularisation", "hypothesis", "tokenise", "timeseries", "drift", "generate", "regmetrics", "dbscan", "rag", "anomaly", "abtest", "fairness", "outliers", "confint", "explain", "loss", "vectors", "bayes", "meanmedian", "sampling", "features", "matrices", "gradients", "hclust", "finetune", "pipelines", "deploying", "gdpr", "fraud", "churn", "fashion", "lending"]

PROMPT = """You are checking the narration of an educational video against its script.
First transcribe the audio word for word. Then compare the transcript with the script below and list
EVERY difference that a listener would notice:
- words or phrases spoken that are not in the script (for example stage directions, bracketed
  instructions or style notes read aloud, such as "long pause" or "clear, warm, calm teacher")
- script words that are missing, changed, repeated or mispronounced into a different word
- numbers that differ in value
Ignore differences of formatting only: digits vs words ("12" vs "twelve"), punctuation, capitals,
British vs American spelling, "per cent" vs "%".

Answer with JSON only, no code fence:
{"transcript": "...", "differences": [{"type": "added|missing|changed|number", "script": "...", "heard": "...", "where": "a few words of context"}]}

SCRIPT:
"""


def audio_b64(mp4: Path) -> str:
    wav = subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-i", str(mp4), "-vn", "-ac", "1", "-ar", "16000", "-f", "wav", "-"],
                         capture_output=True, check=True).stdout
    return base64.b64encode(wav).decode()


def ask(script: str, mp4: Path) -> dict:
    body = {"contents": [{"parts": [{"text": PROMPT + script}, {"inlineData": {"mimeType": "audio/wav", "data": audio_b64(mp4)}}]}],
            "generationConfig": {"temperature": 0, "responseMimeType": "application/json"}}
    req = urllib.request.Request(API.format(model=MODEL), data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                d = json.load(r)
            parts = (d.get("candidates") or [{}])[0].get("content", {}).get("parts")
            if parts:
                return json.loads("".join(p.get("text", "") for p in parts))
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 503):
                raise SystemExit(f"Gemini error {e.code}: {e.read().decode(errors='replace')[:400]}")
        except json.JSONDecodeError:
            pass
        time.sleep(10 * (attempt + 1))
    raise SystemExit(f"{mp4}: no usable answer after retries")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--only", nargs="*", type=int)
    ap.add_argument("--lang", default="en", help="deliverables/<N>/<lang>/ and review/<lesson>/<lang>/")
    a = ap.parse_args()
    outdir = ROOT / "review" / "audit"
    outdir.mkdir(parents=True, exist_ok=True)
    total = 0
    for n, lesson in enumerate(ORDER, 1):
        if a.only and n not in a.only:
            continue
        folder = ROOT / "deliverables" / str(n) / a.lang
        if a.lang != "en" and not folder.exists():
            continue
        mp4 = next(folder.glob("*.mp4"))
        cues = json.loads((ROOT / "review" / lesson / a.lang / "tts-input.json").read_text())["cues"]
        script = "\n".join(c["text"] for c in cues)
        res = ask(script, mp4)
        res.update({"video": n, "lesson": lesson, "file": str(mp4.relative_to(ROOT))})
        (outdir / f"{n:02d}-{lesson}{'' if a.lang == 'en' else '-' + a.lang}.json").write_text(json.dumps(res, indent=1, ensure_ascii=False) + "\n")
        diffs = res.get("differences", [])
        total += len(diffs)
        print(f"{n:2} {lesson:9} {'OK' if not diffs else f'{len(diffs)} difference(s)'}", flush=True)
        for d in diffs:
            print(f"     [{d.get('type')}] script “{d.get('script', '')}” → heard “{d.get('heard', '')}” ({d.get('where', '')})", flush=True)
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main())
