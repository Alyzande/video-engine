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
import math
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
MAX_TAKES = 2  # whole-script takes (1 request each) per render; a second only if no cutting of the first matches
MAX_REDO_LINES = 5  # more listen-back failures than this means a bad split: stop and ask, don't re-voice
# Voices are ids from GET v1beta/voices: the library's prebuilt voices (e.g. "en-gb-tutor-4", with a
# built-in accent) or the user's own custom voices designed in AI Studio ("voice_xxxxxxxx").
# Shortlist: British English female voices whose library persona fits calm teaching.
SHORTLIST = ["en-gb-tutor-4", "en-gb-tutor-13", "en-gb-training-2", "en-gb-tutor-21", "en-gb-tutor-11", "en-gb-storyteller-2"]
# Gemini 3.8 TTS reads the text as a verbatim transcript: delivery directions go in the request's own
# speechMetadata.style field, kept short (accent comes from the chosen voice, not the style). Written
# into the text, as earlier models expected, they were sometimes read aloud.
STYLE = {
    "en": "calm, warm teacher",
    "fr": "calm, warm teacher",
    "de": "calm, warm teacher",
    "ru": "calm, warm teacher",
}
LANGUAGE_CODE = {"en": "en-GB", "fr": "fr-FR", "de": "de-DE", "ru": "ru-RU"}


def _hint(code: int) -> str:
    return " (check the network secret for generativelanguage.googleapis.com, header X-Goog-Api-Key)" if code in (401, 403) else ""


def synthesize(text: str, voice: str, lang: str, model: str = MODEL, refresh: bool = False, raw_prompt: bool = False, take: int = 0) -> np.ndarray:
    # raw_prompt: no style at all (a fallback when a line keeps coming out wrong).
    part = {"text": text} if raw_prompt else {"text": text, "speechMetadata": {"style": STYLE[lang]}}
    body = {
        "contents": [{"role": "user", "parts": [part]}],
        "generationConfig": {"responseModalities": ["AUDIO"],
                             "speechConfig": {"languageCode": LANGUAGE_CODE[lang], "voiceConfig": {"voice": voice}}},
    }
    key = hashlib.sha256((model + json.dumps(body, sort_keys=True)).encode()).hexdigest()[:24]
    cached = CACHE / (f"{key}.wav" if take == 0 else f"{key}-take{take + 1}.wav")  # each take kept: a rerun costs nothing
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


def block_prompt(cues: list[dict], lang: str) -> str:
    # The whole script as one transcript, with a <long pause> tag between lines (angle-bracket tags
    # are the 3.8 models' syntax; the older "[long pause]" was read aloud). The style is not in the
    # text: synthesize sends it in speechMetadata.
    return " <long pause> ".join(c["text"] for c in cues)


def expected_speech(lang: str, cues: list[dict], exclude: str = "") -> float | None:
    """Seconds of speech this script should take in this voice language, from the speaking rate of
    the videos already voiced in it (review/*/<lang>/tts-google.json); None if there are none yet."""
    rates = []
    for f in (ROOT / "review").glob(f"*/{lang}/tts-google.json"):
        if f.parts[-3] == exclude:
            continue
        done = json.loads(f.read_text()).get("totalSpeechSec")
        inp = f.with_name("tts-input.json")
        if done and inp.exists():
            rates.append(done / st.expected_weights([c["text"] for c in json.loads(inp.read_text())["cues"]]).sum())
    return float(np.median(rates)) * float(st.expected_weights([c["text"] for c in cues]).sum()) if rates else None


def spoken_tag(x: np.ndarray) -> np.ndarray:
    """Some voices read the style instruction aloud before the script. Listen to the start of the
    take up to each early pause (a few short transcriptions, no TTS requests) and cut off whatever
    is made only of the instruction's words."""
    tag = {w for style in STYLE.values() for w in ct._words(style)}
    db = st.frame_db(x)
    mask, _ = st.speech_mask(db)
    gaps, s0, _ = st.find_gaps(mask, 0.2)
    cut = None
    for g in gaps:
        if g.start > s0 + 10:
            break
        heard = ct._words(ct.transcribe_wav(_wav_bytes(x[int(s0 * st.SR): int((g.start + 0.05) * st.SR)])))
        if not heard or sum(w in tag for w in heard) < 0.8 * len(heard):
            break
        cut = g.end
    if cut is None:
        return x
    print(f"  the voice read the style instruction aloud first; starting the take at {cut:.1f}s", flush=True)
    return x[max(0, int((cut - 0.1) * st.SR)):]


def ended_early(x: np.ndarray, cues: list[dict], expected: float | None) -> list[np.ndarray]:
    """A take far longer than expected usually means the voice read the script and then started part
    of it again. Find where the first full reading stops: listen just before each pause near the
    expected length (a few short transcriptions, no TTS requests) and keep the first pause straight
    after the last line. Returns that shortened take, or nothing if the take looks normal."""
    db = st.frame_db(x)
    mask, _ = st.speech_mask(db)
    gaps, s0, s1 = st.find_gaps(mask, 0.25)
    if not expected or s1 - s0 <= 1.3 * expected:
        return []
    last = ct._words(cues[-1]["text"])
    span = expected * st.expected_weights([cues[-1]["text"]])[0] / st.expected_weights([c["text"] for c in cues]).sum()
    for g in gaps:
        if not s0 + 0.85 * expected <= g.start <= s0 + 1.5 * expected:
            continue
        clip = x[int(max(s0, g.start - 1.3 * span - 0.3) * st.SR): int((g.start + 0.1) * st.SR)]
        heard = ct._words(ct.transcribe_wav(_wav_bytes(clip)))
        if len(set(last) & set(heard)) >= 0.7 * len(set(last)) and heard[-2:] == last[-2:]:
            print(f"  take is {s1 - s0:.0f}s, expected about {expected:.0f}s: the voice started again; using the first {g.start:.1f}s", flush=True)
            return [x[: int((g.start + 0.15) * st.SR)]]
    print(f"  take is {s1 - s0:.0f}s, expected about {expected:.0f}s, but no pause after the last line was found", flush=True)
    return []


def clips_at(x: np.ndarray, cues: list[dict], times: list[float]) -> list[np.ndarray]:
    """The take cut into lines at these boundary times (each snapped to the pause it falls in)."""
    _, clips, _ = st.split(x, cues, overrides={"boundaries": times}, min_gap=0.04, snap=0.1)  # exact points allowed: lines run together
    return [trim(c) for c in clips]  # split adds faded margins; trim back to the speech


def cuttings(x: np.ndarray, cues: list[dict], limit: int = 4, expected: float | None = None) -> list[tuple[np.ndarray, list[float]]]:
    """Candidate ways to cut one take into lines, most likely first, as (take, boundary times). If the
    voice started part of the script again, the take is first shortened to its first full reading.
    The splitter aligns all lines at once, favouring long pauses (gap_weight); a pause inside a line
    can win, so later candidates weigh pause length less and lengths more. Only cuttings whose line
    lengths look right are kept; the estimated cut points come last. The listen-back picks the best."""
    x = spoken_tag(x)
    x = (ended_early(x, cues, expected) or [x])[0]
    out, seen = [], set()
    for gap_weight in (0.35, 0.1, 0.0):
        for min_gap in (0.5, 0.35, 0.25, 0.18, 0.06):  # the model's line breaks are shorter than a human's deliberate pauses
            try:
                segs, _, _ = st.split(x, cues, min_gap=min_gap, gap_weight=gap_weight)
            except ValueError:
                continue
            times = [round((a.end + b.start) / 2, 3) for a, b in zip(segs, segs[1:])]
            if tuple(times) in seen or not all(0.6 <= sg.ratio <= 1.6 for sg in segs):
                continue
            seen.add(tuple(times))
            out.append((x, times))
            if len(out) >= limit - 1:
                break
        if len(out) >= limit - 1:
            break
    out.append((x, estimated_times(x, cues)))
    print(f"  {len(out)} candidate cutting(s) of the take", flush=True)
    return out


def recut(x: np.ndarray, cues: list[dict], times: list[float], heard: dict[int, str], tries: int = 14) -> tuple[list[float], dict[int, str]]:
    """Edit the cut, not the voice: when two neighbouring lines are both wrong, the boundary between
    them is usually in the wrong pause (a word spilled across). Try the other pauses between them,
    longest first, and keep the first where both lines match the script. Transcriptions only."""
    heard, times = dict(heard), list(times)
    db = st.frame_db(x)
    mask, _ = st.speech_mask(db)
    gaps, s0, s1 = st.find_gaps(mask, 0.04)
    for i in sorted(heard):
        if i not in heard or i + 1 not in heard:
            continue
        lo = times[i - 1] if i > 0 else s0
        hi = times[i + 1] if i + 1 < len(times) else s1
        # Where the two lines' lengths put the boundary; try word gaps nearest that point first, and
        # the quietest moment near it (the voice may run two lines together with no pause at all).
        w = st.expected_weights([cues[i]["text"], cues[i + 1]["text"]])
        target = lo + (hi - lo) * w[0] / w.sum()
        pauses = sorted({round((g.start + g.end) / 2, 3) for g in gaps if lo + 0.3 < (g.start + g.end) / 2 < hi - 0.3}, key=lambda t: abs(t - target))
        frames = np.arange(len(db)) * (len(x) / st.SR / len(db))
        near = [k for k in np.flatnonzero(np.abs(frames - target) <= 1.2) if 0 < k < len(db) - 1 and db[k] <= db[k - 1] and db[k] <= db[k + 1]]
        dips: list[float] = []  # dips in loudness between words, nearest the expected point first, 0.12 s apart
        for k in sorted(near, key=lambda k: abs(frames[k] - target)):
            if mask[k] and all(abs(frames[k] - d) >= 0.12 for d in dips):
                dips.append(float(frames[k]))
        points = [p for pair in zip(pauses + [None] * len(dips), dips + [None] * len(pauses)) for p in pair if p is not None][:tries]
        for t in points:
            trial = times[:i] + [t] + times[i + 1:]
            clips = clips_at(x, cues, trial)
            a, b = (ct.transcribe_wav(_wav_bytes(clips[k])) for k in (i, i + 1))
            if not ct.problems(a, cues[i]["text"]) and not ct.problems(b, cues[i + 1]["text"]):
                print(f"  moved the cut between {cues[i]['id']} and {cues[i + 1]['id']} to {trial[i]:.2f}s: both match now", flush=True)
                times = trial
                del heard[i], heard[i + 1]
                break
    return times, heard


def estimated_times(x: np.ndarray, cues: list[dict], window: float = 1.0) -> list[float]:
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
    return times


def estimated_split(x: np.ndarray, cues: list[dict], window: float = 1.0) -> list[np.ndarray]:
    _, clips, _ = st.split(x, cues, overrides={"boundaries": estimated_times(x, cues, window)}, min_gap=0.06)
    return clips


def listen(raw: list[np.ndarray], cues: list[dict]) -> dict[int, str]:
    """Transcribe every clip; the lines whose transcript differs from the script, with what was heard."""
    first = {}
    for i, c in enumerate(cues):
        heard = ct.transcribe_wav(_wav_bytes(raw[i]))
        if ct.problems(heard, c["text"]):
            first[i] = heard
    return first


def render(lesson: str, lang: str, voice: str, mode: str = "block", target: float = -16.0, pre: float = 0.10, post: float = 0.20) -> None:
    review = ROOT / "review" / lesson / lang
    cues = json.loads((review / "tts-input.json").read_text())["cues"]
    weights = st.expected_weights([c["text"] for c in cues])
    raw, warnings = [], []
    first: dict[int, str] = {}
    if mode == "block":  # never falls back to one request per line (that costs ~30 requests)
        # One whole-script request per take, at most MAX_TAKES takes. Each take is cut several ways
        # and listened back (transcription only, no TTS requests); a fresh take is recorded only if
        # no cutting matches, e.g. when the voice repeated or skipped a passage.
        for take in range(MAX_TAKES):
            x = synthesize(block_prompt(cues, lang), voice, lang, take=take)
            best = None
            for k, (xs, times) in enumerate(cuttings(x, cues, expected=expected_speech(lang, cues, exclude=lesson))):
                heard = listen(clips_at(xs, cues, times), cues)
                print(f"  take {take + 1}, cutting {k + 1}: {len(heard)} line(s) differ from the script", flush=True)
                if heard and len(heard) <= MAX_REDO_LINES + 1:  # many wrong lines: this cutting is off, try the next
                    times, heard = recut(xs, cues, times, heard)
                clips = clips_at(xs, cues, times)
                if best is None or len(heard) < len(best[1]):
                    best = (clips, heard)
                if len(heard) <= 1:  # good enough: a single line is re-voiced (or a false flag listened to)
                    break
            raw, first = best  # the cutting with fewest wrong lines; those are re-voiced one by one below
            if len(first) <= MAX_REDO_LINES:
                break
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
    if mode == "lines":
        first = listen(raw, cues)
    # Listen back (done above): redo, one line at a time, any clip where the voice said something
    # that isn't in the script (e.g. markup read aloud). Still wrong after two tries → warning.
    if len(first) > MAX_REDO_LINES:
        for i, heard in first.items():
            print(f"  {cues[i]['id']}: heard \u201c{heard}\u201d", flush=True)
        raise SystemExit(f"{len(first)} lines differ from the script, in every cutting of every take. "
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
            # Two tries with the style, then without it, in case the style itself throws a line off.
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
