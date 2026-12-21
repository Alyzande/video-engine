"""
Google Gemini text-to-speech narration (Gemini API, generativelanguage.googleapis.com).

    python3 audio/tts_google.py audition --lang en                # one line in each shortlisted voice
    python3 audio/tts_google.py render --lesson kmeans --lang en --voice-name Sulafat
    python3 audio/tts_google.py repair --lesson kmeans --lang en --voice-name Sulafat --ids s2.c3

The API key is never read here: the environment's network proxy adds the
X-Goog-Api-Key header to requests for generativelanguage.googleapis.com.
Delivery is steered by a bracketed style tag before each line (the model has no separate
system instruction); every line uses the same tag so the read stays consistent.

render: one clip per cue from review/<lesson>/<lang>/tts-input.json (the same text as the
human script, numbers already spelled out), silence trimmed, the SAME gain applied to every
clip so the whole video sits at -16 LUFS, padded like the human clips, then written with a
manifest to public/audio/<lang>/<lesson>/google/. Synthesised clips are cached by text+voice,
so re-running after a script edit only pays for the changed lines.

Listen-back: every clip is transcribed (audio/check_transcript.py) and any line where the voice
said something not in the script (markup or the style tag read aloud) is re-voiced on its own.
repair: re-voice just the named lines of a rendered lesson, keeping the rest of the take.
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
import check_transcript as ct  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
MODEL = "gemini-3.8-flash-tts"
API = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
CACHE = ROOT / ".cache" / "tts"
# Requests sent to the TTS API in this run (cached clips are free). The account allows 100 a day,
# so render/repair print this, and a normal video should cost 1–3 per language.
REQUESTS = 0
MAX_TAKES = 2  # whole-script takes per render before the cut points are estimated instead
MAX_REDO_LINES = 5  # more listen-back failures than this means a bad split: stop and ask, don't re-voice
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
        global REQUESTS
        REQUESTS += 1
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


def _wav_bytes(x: np.ndarray, rate: int = 16000) -> bytes:
    """16-bit mono WAV of a clip, resampled for the transcription request."""
    y = np.interp(np.arange(0, len(x), st.SR / rate), np.arange(len(x)), x)
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(np.clip(np.round(y * 32767), -32768, 32767).astype("<i2").tobytes())
    return buf.getvalue()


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


def block_clips(cues: list[dict], voice: str, lang: str) -> list[np.ndarray]:
    """Whole script in ONE request (consistent delivery), split at the gaps between lines with the
    same splitter as a human take. At most MAX_TAKES takes: if neither splits cleanly, the cut points
    of the last take are estimated from the expected line lengths (snapped to the quietest nearby
    moment); the listen-back check then catches any line cut in the wrong place."""
    # Lines are separated by blank lines only. A bracketed "[long pause]" cue was read out loud by
    # the model, so no markup goes between lines; the splitter finds the natural gaps instead.
    prompt = f"{STYLE[lang]}\n\n" + "\n\n".join(c["text"] for c in cues)
    for attempt in range(MAX_TAKES):
        x = synthesize(prompt, voice, lang, raw_prompt=True, refresh=attempt > 0)
        for min_gap in (0.5, 0.35, 0.25, 0.18):  # the model's line breaks are shorter than a human's deliberate pauses
            try:
                segs, clips, _ = st.split(x, cues, min_gap=min_gap)
            except ValueError as e:
                print(f"  take {attempt + 1} (min gap {min_gap}s): {e}")
                continue
            bad = [s.cue for s in segs if not 0.6 <= s.ratio <= 1.6]
            if not bad:
                return [trim(c) for c in clips]  # split adds faded margins; trim back to the speech
            print(f"  take {attempt + 1} (min gap {min_gap}s): suspicious lengths for {', '.join(bad)}")
    print("  no clean split: estimating the cut points of the last take from the line lengths")
    return [trim(c) for c in estimated_split(x, cues)]


def estimated_split(x: np.ndarray, cues: list[dict], window: float = 1.0) -> list[np.ndarray]:
    """Cut a take into lines where the expected line lengths put each boundary, moved to the longest
    pause (or failing that the quietest moment) within ±window seconds."""
    db = st.frame_db(x)
    mask, _ = st.speech_mask(db)
    gaps, s0, s1 = st.find_gaps(mask, 0.06)
    w = st.expected_weights([c["text"] for c in cues])
    targets = s0 + np.cumsum(w[:-1]) / w.sum() * (s1 - s0)
    times = []
    for tg in targets:
        near = [g for g in gaps if abs((g.start + g.end) / 2 - tg) <= window]
        if near:
            g = max(near, key=lambda g: (g.end - g.start) - 0.2 * abs((g.start + g.end) / 2 - tg))
            times.append((g.start + g.end) / 2)
        else:
            frames = np.arange(len(db)) * (len(x) / st.SR / len(db))
            sel = np.where(np.abs(frames - tg) <= window)[0]
            times.append(float(frames[sel[np.argmin(db[sel])]]) if len(sel) else float(tg))
    for i in range(1, len(times)):  # keep the boundaries in order
        times[i] = max(times[i], times[i - 1] + 0.3)
    _, clips, _ = st.split(x, cues, overrides={"boundaries": times}, min_gap=0.06)
    return clips


def render(lesson: str, lang: str, voice: str, mode: str = "block", target: float = -16.0, pre: float = 0.10, post: float = 0.20) -> None:
    review = ROOT / "review" / lesson / lang
    cues = json.loads((review / "tts-input.json").read_text())["cues"]
    weights = st.expected_weights([c["text"] for c in cues])
    raw, warnings = [], []
    if mode == "block":
        raw = block_clips(cues, voice, lang)  # never falls back to one request per line (that costs ~30 requests)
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
    # Listen back: transcribe every clip and redo, one line at a time, any clip where the voice said
    # something that isn't in the script (e.g. markup read aloud). Still wrong after two tries → warning.
    first = {}
    for i, c in enumerate(cues):
        heard = ct.transcribe_wav(_wav_bytes(raw[i]))
        if ct.problems(heard, c["text"]):
            first[i] = heard
    if len(first) > MAX_REDO_LINES:
        for i, heard in first.items():
            print(f"  {cues[i]['id']}: heard \u201c{heard}\u201d", flush=True)
        raise SystemExit(f"{len(first)} lines differ from the script, so the take was probably split in the wrong places. "
                         f"Nothing was saved and no lines were re-voiced (that could cost up to {2 * len(first)} requests). "
                         f"TTS requests used: {REQUESTS}. Check the split, or re-voice named lines with `repair`.")
    for i, c in enumerate(cues):
        for attempt in range(3):
            heard = first.get(i, "") if attempt == 0 else ct.transcribe_wav(_wav_bytes(raw[i]))
            if attempt == 0 and i not in first:
                break
            issues = ct.problems(heard, c["text"])
            if not issues:
                break
            print(f"  {c['id']}: {', '.join(issues)}: heard \u201c{heard}\u201d", flush=True)
            if attempt < 2:  # second redo without the style tag, which some lines make the model read aloud
                raw[i] = trim(synthesize(c["text"], voice, lang, refresh=attempt > 0, raw_prompt=attempt == 1))
        else:
            warnings.append(f"{c['id']}: transcript still differs from the script ({', '.join(issues)}) — listen to this line")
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
    print(f"  TTS requests used: {REQUESTS}")
    for w in warnings:
        print("  ⚠", w)


def repair(lesson: str, lang: str, voice: str, ids: list[str], pre: float = 0.10, post: float = 0.20) -> None:
    """Re-voice only the named lines of an already rendered lesson (one request per line), checked
    by transcription, at the loudness of the clip each replaces, so the rest of the take is kept."""
    review = ROOT / "review" / lesson / lang
    cues = {c["id"]: c for c in json.loads((review / "tts-input.json").read_text())["cues"]}
    out = ROOT / "public" / "audio" / lang / lesson / "google"
    manifest = json.loads((out / "manifest.json").read_text())
    ceiling = 10 ** (-1.5 / 20)
    for cid in ids:
        c = cues[cid]
        old = trim(st.read_raw(out / f"{cid}.wav"))
        for attempt in range(4):
            # Two tries with the style tag, then without it: some lines make the model read the tag aloud.
            y = trim(synthesize(c["text"], voice, lang, refresh=attempt in (1, 3), raw_prompt=attempt >= 2))
            heard = ct.transcribe_wav(_wav_bytes(y))
            issues = ct.problems(heard, c["text"])
            if not issues:
                break
            print(f"  {cid} attempt {attempt + 1}: {', '.join(issues)}: heard \u201c{heard}\u201d", flush=True)
        else:
            raise SystemExit(f"{cid}: still differs from the script after 4 tries")
        gain = 10 ** ((loudness(old) - loudness(y)) / 20)
        y = np.clip(y * gain, -ceiling, ceiling)
        y = np.concatenate([np.zeros(int(pre * st.SR), np.float32), y, np.zeros(int(post * st.SR), np.float32)])
        st.write_wav(out / f"{cid}.wav", y)
        manifest[cid]["durationSec"] = round(len(y) / st.SR, 3)
        print(f"  {cid}: {len(old) / st.SR:.2f}s → {len(y) / st.SR:.2f}s, heard \u201c{heard}\u201d", flush=True)
    (out / "manifest.json").write_text(json.dumps(manifest, indent=1) + "\n")
    meta_path = review / "tts-google.json"
    meta = json.loads(meta_path.read_text()) if meta_path.exists() else {}
    meta["repaired"] = sorted(set(meta.get("repaired", []) + ids))
    meta_path.write_text(json.dumps(meta, indent=1) + "\n")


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
    f = sub.add_parser("repair", help="re-voice only some lines of a rendered lesson")
    f.add_argument("--lesson", required=True)
    f.add_argument("--lang", default="en")
    f.add_argument("--voice-name", required=True)
    f.add_argument("--ids", required=True, help="comma-separated cue ids, e.g. s2.c3,s5.c9")
    args = ap.parse_args()
    if args.cmd == "audition":
        audition(args.lang, args.line)
    elif args.cmd == "repair":
        repair(args.lesson, args.lang, args.voice_name, args.ids.split(","))
    else:
        render(args.lesson, args.lang, args.voice_name, args.mode)
    return 0


if __name__ == "__main__":
    sys.exit(main())
