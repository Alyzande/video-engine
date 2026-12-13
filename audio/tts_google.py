"""
Google Cloud Text-to-Speech narration.

    python3 audio/tts_google.py audition --lang en                # one line in each shortlisted voice
    python3 audio/tts_google.py render --lesson kmeans --lang en --voice-name en-GB-Chirp3-HD-Aoede

The API key is never read here: the environment's network proxy adds the
X-Goog-Api-Key header to requests for texttospeech.googleapis.com.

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
API = "https://texttospeech.googleapis.com/v1/text:synthesize"
CACHE = ROOT / ".cache" / "tts"
SHORTLIST = {
    "en": ["en-GB-Chirp3-HD-Aoede", "en-GB-Chirp3-HD-Kore", "en-GB-Chirp3-HD-Leda", "en-GB-Neural2-A", "en-GB-Neural2-C", "en-GB-Studio-C"],
}
LANG_CODES = {"en": "en-GB", "fr": "fr-FR", "de": "de-DE", "ru": "ru-RU"}


def synthesize(text: str, voice: str, lang: str, rate: float = 1.0) -> np.ndarray:
    body = {
        "input": {"text": text},
        "voice": {"languageCode": LANG_CODES[lang], "name": voice},
        "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": st.SR, "speakingRate": rate},
    }
    key = hashlib.sha256(json.dumps(body, sort_keys=True).encode()).hexdigest()[:24]
    cached = CACHE / f"{key}.wav"
    if not cached.exists():
        req = urllib.request.Request(API, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                audio = base64.b64decode(json.load(r)["audioContent"])
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors="replace")[:600]
            hint = " (no API key reached Google: check the network secret for texttospeech.googleapis.com, header X-Goog-Api-Key)" if e.code in (401, 403) else ""
            raise SystemExit(f"Google TTS error {e.code}{hint}: {msg}")
        CACHE.mkdir(parents=True, exist_ok=True)
        cached.write_bytes(audio)
    with wave.open(io.BytesIO(cached.read_bytes())) as w:
        assert w.getframerate() == st.SR and w.getnchannels() == 1 and w.getsampwidth() == 2, "unexpected TTS audio format"
        return np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float32) / 32768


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


def render(lesson: str, lang: str, voice: str, rate: float, target: float = -16.0, pre: float = 0.10, post: float = 0.20) -> None:
    review = ROOT / "review" / lesson / lang
    cues = json.loads((review / "tts-input.json").read_text())["cues"]
    raw = []
    for i, c in enumerate(cues, 1):
        print(f"  {i:2}/{len(cues)} {c['id']}", flush=True)
        raw.append(trim(synthesize(c["text"], voice, lang, rate)))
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
    meta = {"voice": voice, "speakingRate": rate, "gainDb": round(20 * np.log10(gain), 2), "totalSpeechSec": round(sum(len(r) for r in raw) / st.SR, 2)}
    (review / "tts-google.json").write_text(json.dumps(meta, indent=1) + "\n")
    print(f"{len(cues)} clips → {out.relative_to(ROOT)}  ({meta})")


def audition(lang: str, line: str | None) -> None:
    text = line or "The total squared distance drops from four hundred and seven to two hundred and forty-nine. Each round, fewer points move."
    outdir = ROOT / "out" / "audition" / lang
    outdir.mkdir(parents=True, exist_ok=True)
    parts = []
    for v in SHORTLIST[lang]:
        y = trim(synthesize(text, v, lang))
        st.write_wav(outdir / f"{v}.wav", y)
        parts += [y, np.zeros(int(1.0 * st.SR), np.float32)]
        print("  ", v)
    st.write_wav(outdir / "all-voices.wav", np.concatenate(parts))
    print(f"wrote {outdir.relative_to(ROOT)}/ (voices in order: {', '.join(SHORTLIST[lang])})")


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
    r.add_argument("--rate", type=float, default=1.0)
    args = ap.parse_args()
    if args.cmd == "audition":
        audition(args.lang, args.line)
    else:
        render(args.lesson, args.lang, args.voice_name, args.rate)
    return 0


if __name__ == "__main__":
    sys.exit(main())
