"""
Google Gemini text-to-speech narration (Gemini API, generativelanguage.googleapis.com).

    python3 audio/tts_google.py audition --lang en                # one line in each shortlisted voice
    python3 audio/tts_google.py render --lesson kmeans --lang en --voice-name Sulafat

The API key is never read here: the environment's network proxy adds the
X-Goog-Api-Key header to requests for generativelanguage.googleapis.com.
Delivery is steered by a bracketed style tag before each line (the model has no separate
system instruction); every line uses the same tag so the read stays consistent.

render: one clip per cue from review/<lesson>/<lang>/tts-input.json (the same text as the
human script, numbers already spelled out), silence trimmed, the SAME gain applied to every
clip so the whole video sits at -16 LUFS, padded like the human clips, then written with a
manifest to public/audio/<lang>/<lesson>/google/. Synthesised clips are cached by text+voice,
so re-running after a script edit only pays for the changed lines.
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import io
import json
import re
import time
import subprocess
import sys
import urllib.error
import urllib.request
import wave
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import split_take as st  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
MODEL = "gemini-3.8-flash-tts"
API = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
CACHE = ROOT / ".cache" / "tts"
# Voices are ids from GET v1beta/voices: the library's prebuilt voices (e.g. "en-gb-tutor-4", with a
# built-in accent) or the user's own custom voices designed in AI Studio ("voice_xxxxxxxx").
# Shortlist: British English female voices whose library persona fits calm teaching.
SHORTLIST = ["en-gb-tutor-4", "en-gb-tutor-13", "en-gb-training-2", "en-gb-tutor-21", "en-gb-tutor-11", "en-gb-storyteller-2"]
STYLE = {
    "en": "[clear, warm, calm teacher]",
    "fr": "[voix claire et chaleureuse, accent français standard, ton de professeure calme]",
    "de": "[warme, klare Stimme, Hochdeutsch, ruhige Lehrerin]",
    "ru": "[тёплый, чёткий голос, литературное произношение, спокойная учительница]",
}


def _hint(code: int) -> str:
    return " (check the network secret for generativelanguage.googleapis.com, header X-Goog-Api-Key)" if code in (401, 403) else ""


def synthesize(text: str, voice: str, lang: str, model: str = MODEL, refresh: bool = False, raw_prompt: bool = False) -> np.ndarray:
    body = {
        "contents": [{"parts": [{"text": text if raw_prompt else f"{STYLE[lang]} {text}"}]}],
        "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}},
    }
    key = hashlib.sha256((model + json.dumps(body, sort_keys=True)).encode()).hexdigest()[:24]
    cached = CACHE / f"{key}.wav"
    if refresh or not cached.exists():
        req = urllib.request.Request(API.format(model=model), data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
        for attempt in range(8):
            try:
                with urllib.request.urlopen(req, timeout=120) as r:
                    d = json.load(r)
                break
            except urllib.error.HTTPError as e:
                msg = e.read().decode(errors="replace")[:600]
                if e.code in (429, 500, 503) and attempt < 7:  # rate limit (10/min on Tier 1) or transient
                    m = re.search(r"retry in ([\d.]+)s", msg)
                    wait = float(m.group(1)) + 1 if m else 20
                    print(f"     (Google rate limit, waiting {wait:.0f}s)", flush=True)
                    time.sleep(wait)
                    continue
                raise SystemExit(f"Gemini TTS error {e.code}{_hint(e.code)}: {msg}")
        else:
            raise SystemExit("Gemini TTS: gave up after repeated rate limits")
        CACHE.mkdir(parents=True, exist_ok=True)
        cached.write_bytes(base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]))
    return st.read_raw(cached)  # decodes and resamples 24 kHz → 48 kHz mono


def trim(x: np.ndarray) -> np.ndarray:
    db = st.frame_db(x)
    on = np.flatnonzero(db > db.max() - 40)
    n = int(st.SR * st.HOP)
    return x[max(0, on[0] * n): (on[-1] + 1) * n] if len(on) else x


def loudness(x: np.ndarray) -> float:
    p = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostdin", "-f", "f32le", "-ar", str(st.SR), "-ac", "1", "-i", "-", "-af", "ebur128=framelog=quiet", "-f", "null", "-"],
        input=x.astype("<f4").tobytes(), capture_output=True,
    )
    lines = [l for l in p.stderr.decode().splitlines() if l.strip().startswith("I:")]
    return float(lines[-1].split()[1])


def block_clips(cues: list[dict], voice: str, lang: str) -> list[np.ndarray] | None:
    """Whole script in ONE request (consistent delivery, ~30 s, no rate-limit waits), split at the
    '[long pause]' breaks with the same splitter as a human take. None if the split looks wrong."""
    prompt = f"{STYLE[lang]}\n\n" + "\n\n[long pause]\n\n".join(c["text"] for c in cues)
    for attempt in range(4):
        x = synthesize(prompt, voice, lang, raw_prompt=True, refresh=attempt > 0)
        for min_gap in (0.5, 0.35):  # the model's line breaks are shorter than a human's deliberate pauses
            try:
                segs, clips, _ = st.split(x, cues, min_gap=min_gap)
            except ValueError as e:
                print(f"  block attempt {attempt + 1}: {e}")
                continue
            bad = [s.cue for s in segs if not 0.6 <= s.ratio <= 1.6]
            if not bad:
                return [trim(c) for c in clips]  # split adds faded margins; trim back to the speech
            print(f"  block attempt {attempt + 1} (min gap {min_gap}s): suspicious lengths for {', '.join(bad)}")
    return None


def render(lesson: str, lang: str, voice: str, mode: str = "block", target: float = -16.0, pre: float = 0.10, post: float = 0.20) -> None:
    review = ROOT / "review" / lesson / lang
    cues = json.loads((review / "tts-input.json").read_text())["cues"]
    weights = st.expected_weights([c["text"] for c in cues])
    raw, warnings = [], []
    if mode == "block":
        clips = block_clips(cues, voice, lang)
        if clips is None:
            print("  falling back to one request per line")
            mode = "lines"
        else:
            raw = clips
    for i, c in enumerate(cues if mode == "lines" else [], 1):
        y = trim(synthesize(c["text"], voice, lang))
        # Speech models occasionally add or drop words: a clip far from its expected length is
        # regenerated (up to twice) and reported if it still looks wrong.
        for attempt in range(3):
            raw_ok = True
            if i > 3:
                rate = sum(len(r) for r in raw) / st.SR / weights[: len(raw)].sum()
                ratio = len(y) / st.SR / (weights[i - 1] * rate)
                raw_ok = 0.6 <= ratio <= 1.6
            if raw_ok or attempt == 2:
                break
            y = trim(synthesize(c["text"], voice, lang, refresh=True))
        if not raw_ok:
            warnings.append(f"{c['id']}: length {ratio:.2f}× expected after retries — listen to this line")
        print(f"  {i:2}/{len(cues)} {c['id']} {len(y) / st.SR:.2f}s", flush=True)
        raw.append(y)
    gap = np.zeros(int(0.5 * st.SR), dtype=np.float32)
    gain = 10 ** ((target - loudness(np.concatenate([np.concatenate([r, gap]) for r in raw]))) / 20)
    ceiling = 10 ** (-1.5 / 20)
    out = ROOT / "public" / "audio" / lang / lesson / "google"
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.wav"):
        old.unlink()
    manifest = {}
    for c, r in zip(cues, raw):
        y = np.clip(r * gain, -ceiling, ceiling)
        y = np.concatenate([np.zeros(int(pre * st.SR), np.float32), y, np.zeros(int(post * st.SR), np.float32)])
        st.write_wav(out / f"{c['id']}.wav", y)
        manifest[c["id"]] = {"file": f"audio/{lang}/{lesson}/google/{c['id']}.wav", "durationSec": round(len(y) / st.SR, 3)}
    (out / "manifest.json").write_text(json.dumps(manifest, indent=1) + "\n")
    meta = {"model": MODEL, "voice": voice, "mode": mode, "style": STYLE[lang], "warnings": warnings, "gainDb": round(20 * np.log10(gain), 2), "totalSpeechSec": round(sum(len(r) for r in raw) / st.SR, 2)}
    (review / "tts-google.json").write_text(json.dumps(meta, indent=1) + "\n")
    print(f"{len(cues)} clips → {out.relative_to(ROOT)}  ({meta})")
    for w in warnings:
        print("  ⚠", w)


def audition(lang: str, line: str | None) -> None:
    text = line or "The total squared distance drops from four hundred and seven to two hundred and forty-nine. Each round, fewer points move."
    outdir = ROOT / "out" / "audition" / lang
    outdir.mkdir(parents=True, exist_ok=True)
    parts = []
    for v in SHORTLIST:
        y = trim(synthesize(text, v, lang))
        st.write_wav(outdir / f"{v}.wav", y)
        parts += [y, np.zeros(int(1.0 * st.SR), np.float32)]
        print("  ", v)
    st.write_wav(outdir / "all-voices.wav", np.concatenate(parts))
    print(f"wrote {outdir.relative_to(ROOT)}/ (voices in order: {', '.join(SHORTLIST)})")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("audition")
    a.add_argument("--lang", default="en")
    a.add_argument("--line")
    r = sub.add_parser("render")
    r.add_argument("--lesson", default="kmeans")
    r.add_argument("--lang", default="en")
    r.add_argument("--voice-name", required=True)
    r.add_argument("--mode", choices=["block", "lines"], default="block", help="block: whole script in one request (default); lines: one request per line")
    args = ap.parse_args()
    if args.cmd == "audition":
        audition(args.lang, args.line)
    else:
        render(args.lesson, args.lang, args.voice_name, args.mode)
    return 0


if __name__ == "__main__":
    sys.exit(main())
