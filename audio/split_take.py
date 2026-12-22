"""
One-take narration splitter.

    python3 audio/split_take.py TAKE.wav --lesson kmeans --lang en --voice alyzande

1. Normalise the whole take once (high-pass 80 Hz, two-pass EBU R128 loudnorm to -16 LUFS,
   true peak -1.5 dBTP, 48 kHz mono), so every line has the same loudness.
2. Find pauses: 10 ms RMS frames against a noise floor measured from the quietest frames.
3. Choose which pauses are the line breaks with dynamic programming: of all ways to pick
   (lines - 1) pauses, take the one whose line lengths best match the expected relative
   lengths of the script lines (longer pauses are preferred). A short mid-line pause is
   therefore never mistaken for a line break unless the lengths say so.
4. Write one WAV per cue plus manifest.json to public/audio/<lang>/<lesson>/<voice>/,
   and a boundary report to review/<lesson>/<lang>/split-<voice>.md for a human check.

Fixes without re-recording go in review/<lesson>/<lang>/split-<voice>.overrides.json:
    {"cut": [[12.4, 15.9]],            # remove a fluffed attempt (seconds in the original take)
     "boundaries": [3.1, 7.8, ...]}    # or force every line break (lines - 1 times, seconds)
"""
from __future__ import annotations

import argparse
import json
import math
import re
import subprocess
import sys
import wave
from dataclasses import dataclass
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
SR = 48_000
HOP = 0.010  # analysis frame, seconds


# ---------------------------------------------------------------- audio I/O
def _ffmpeg(args: list[str], **kw) -> subprocess.CompletedProcess:
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostdin", "-y", *args], capture_output=True, **kw)


def normalise(path: Path, target_lufs: float = -16.0, tp: float = -1.5) -> np.ndarray:
    """Two-pass loudnorm. Returns float32 mono samples at 48 kHz."""
    pre = "highpass=f=80"
    p1 = _ffmpeg(["-i", str(path), "-af", f"{pre},loudnorm=I={target_lufs}:TP={tp}:LRA=11:print_format=json", "-f", "null", "-"])
    if p1.returncode:
        raise RuntimeError(p1.stderr.decode(errors="replace")[-2000:])
    m = json.loads(re.findall(r"\{[^{}]*\}", p1.stderr.decode(errors="replace"))[-1])
    if not math.isfinite(float(m["input_i"])):  # silent file
        raise ValueError("the take appears to be silent")
    filt = (
        f"{pre},loudnorm=I={target_lufs}:TP={tp}:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
        f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,"
        f"alimiter=limit={10 ** (tp / 20):.4f}:level=disabled"
    )
    p2 = _ffmpeg(["-i", str(path), "-af", filt, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"])
    if p2.returncode:
        raise RuntimeError(p2.stderr.decode(errors="replace")[-2000:])
    return np.frombuffer(p2.stdout, dtype="<f4").astype(np.float32)


def read_raw(path: Path) -> np.ndarray:
    """Decode without processing (used by tests and --no-normalise)."""
    p = _ffmpeg(["-i", str(path), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"])
    if p.returncode:
        raise RuntimeError(p.stderr.decode(errors="replace")[-2000:])
    return np.frombuffer(p.stdout, dtype="<f4").astype(np.float32)


def write_wav(path: Path, x: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    pcm = np.clip(np.round(x * 32767), -32768, 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


# ---------------------------------------------------------------- analysis
@dataclass
class Gap:
    start: float  # seconds
    end: float

    @property
    def length(self) -> float:
        return self.end - self.start


def frame_db(x: np.ndarray) -> np.ndarray:
    n = int(SR * HOP)
    frames = x[: len(x) // n * n].reshape(-1, n)
    rms = np.sqrt(np.mean(frames.astype(np.float64) ** 2, axis=1))
    return 20 * np.log10(np.maximum(rms, 1e-7))


def speech_mask(db: np.ndarray, min_speech: float = 0.08) -> tuple[np.ndarray, float]:
    floor = float(np.percentile(db, 10))
    loud = float(np.percentile(db, 95))
    thr = min(max(floor + 10, loud - 45), loud - 15)
    mask = db > thr
    # drop clicks: speech islands shorter than min_speech
    k = max(1, int(round(min_speech / HOP)))
    i = 0
    while i < len(mask):
        if mask[i]:
            j = i
            while j < len(mask) and mask[j]:
                j += 1
            if j - i < k:
                mask[i:j] = False
            i = j
        else:
            i += 1
    return mask, thr


def find_gaps(mask: np.ndarray, min_gap: float) -> tuple[list[Gap], float, float]:
    """Silences of at least min_gap between the first and last speech frame."""
    idx = np.flatnonzero(mask)
    if len(idx) == 0:
        raise ValueError("no speech found in the take")
    first, last = idx[0], idx[-1] + 1
    gaps: list[Gap] = []
    i = first
    while i < last:
        if not mask[i]:
            j = i
            while j < last and not mask[j]:
                j += 1
            if (j - i) * HOP >= min_gap:
                gaps.append(Gap(i * HOP, j * HOP))
            i = j
        else:
            i += 1
    return gaps, first * HOP, last * HOP


def expected_weights(texts: list[str]) -> np.ndarray:
    """Relative spoken length of each line: letters and digits, plus a little per comma/full stop."""
    w = [len(re.findall(r"\w", t)) + 3 * t.count(",") + 5 * len(re.findall(r"[.:;?!]", t)) + 4 for t in texts]
    return np.asarray(w, dtype=float)


def choose_boundaries(gaps: list[Gap], speech_start: float, speech_end: float, weights: np.ndarray, gap_weight: float = 0.35) -> list[int]:
    """Pick len(weights)-1 gaps (indices, ascending) minimising duration mismatch. O(N·G²)."""
    n, g = len(weights), len(gaps)
    if n == 1:
        return []
    if g < n - 1:
        raise ValueError(f"found only {g} pauses but the script has {n} lines (need {n - 1}). Pause a little longer between lines, or add boundaries in the overrides file.")
    longest = sorted((x.length for x in gaps), reverse=True)[: n - 1]
    scale = (speech_end - speech_start - sum(longest)) / weights.sum()
    exp = weights * scale

    def seg_cost(i: int, t0: float, t1: float) -> float:
        d = t1 - t0
        if d <= 0.05:
            return math.inf
        return math.log(d / exp[i]) ** 2

    gap_bonus = [-gap_weight * math.log(max(x.length, 0.05)) for x in gaps]
    INF = math.inf
    # dp[i][j]: best cost with lines 0..i ending at gap j (line i+1 starts after gap j)
    dp = np.full((n - 1, g), INF)
    back = np.full((n - 1, g), -1, dtype=int)
    for j in range(g):
        dp[0][j] = seg_cost(0, speech_start, gaps[j].start) + gap_bonus[j]
    for i in range(1, n - 1):
        for j in range(i, g):
            best, arg = INF, -1
            for p in range(i - 1, j):
                if dp[i - 1][p] == INF:
                    continue
                c = dp[i - 1][p] + seg_cost(i, gaps[p].end, gaps[j].start)
                if c < best:
                    best, arg = c, p
            if arg >= 0:
                dp[i][j] = best + gap_bonus[j]
                back[i][j] = arg
    final = [dp[n - 2][j] + seg_cost(n - 1, gaps[j].end, speech_end) for j in range(g)]
    j = int(np.argmin(final))
    if not math.isfinite(final[j]):
        raise ValueError("could not match the pauses to the script lines")
    chosen = [j]
    for i in range(n - 2, 0, -1):
        j = int(back[i][j])
        chosen.append(j)
    return chosen[::-1]


def apply_cuts(x: np.ndarray, cuts: list[list[float]]) -> tuple[np.ndarray, list[tuple[float, float]]]:
    """Remove [start, end] ranges (seconds). Returns audio and a map for reporting."""
    keep = np.ones(len(x), dtype=bool)
    for a, b in cuts:
        keep[int(a * SR): int(b * SR)] = False
    return x[keep], [(float(a), float(b)) for a, b in cuts]


# ---------------------------------------------------------------- main
@dataclass
class Segment:
    cue: str
    text: str
    start: float
    end: float
    expected: float

    @property
    def ratio(self) -> float:
        return (self.end - self.start) / self.expected


def split(x: np.ndarray, cues: list[dict], overrides: dict | None = None, min_gap: float = 0.7, pre_pad: float = 0.10, post_pad: float = 0.20, gap_weight: float = 0.35, snap: float = 0.5):
    overrides = overrides or {}
    x, _ = apply_cuts(x, overrides.get("cut", []))
    db = frame_db(x)
    mask, thr = speech_mask(db)
    gaps, s0, s1 = find_gaps(mask, min_gap)
    weights = expected_weights([c["text"] for c in cues])
    n = len(cues)
    if overrides.get("boundaries"):
        b = sorted(overrides["boundaries"])
        if len(b) != n - 1:
            raise ValueError(f"overrides.boundaries needs {n - 1} times, got {len(b)}")
        # each forced boundary becomes a zero-width gap snapped to the nearest real pause if within `snap` s
        chosen_gaps = []
        for t in b:
            near = min(gaps, key=lambda gp: abs((gp.start + gp.end) / 2 - t), default=None)
            chosen_gaps.append(near if near and abs((near.start + near.end) / 2 - t) < snap else Gap(t, t))
    else:
        chosen_gaps = [gaps[i] for i in choose_boundaries(gaps, s0, s1, weights, gap_weight)]

    bounds = [s0] + [v for gp in chosen_gaps for v in (gp.start, gp.end)] + [s1]
    scale = sum(bounds[2 * i + 1] - bounds[2 * i] for i in range(n)) / weights.sum()
    segs = [Segment(c["id"], c["text"], bounds[2 * i], bounds[2 * i + 1], weights[i] * scale) for i, c in enumerate(cues)]

    clips = []
    total = len(x) / SR
    for i, sg in enumerate(segs):
        lo = sg.start - pre_pad
        hi = sg.end + post_pad
        if i > 0:
            lo = max(lo, (segs[i - 1].end + sg.start) / 2)
        if i < n - 1:
            hi = min(hi, (sg.end + segs[i + 1].start) / 2)
        lo, hi = max(lo, 0.0), min(hi, total)
        clip = x[int(lo * SR): int(hi * SR)].copy()
        f = min(int(0.015 * SR), len(clip) // 4)
        if f > 0:
            ramp = np.linspace(0, 1, f, dtype=np.float32)
            clip[:f] *= ramp
            clip[-f:] *= ramp[::-1]
        clips.append(clip)
    info = {"threshold_db": thr, "gaps_found": len(gaps), "speech_start": s0, "speech_end": s1, "cuts": overrides.get("cut", [])}
    return segs, clips, info


def report(lesson: str, lang: str, voice: str, take: Path, segs: list[Segment], info: dict) -> tuple[str, list[str]]:
    flags = []
    lines = [f"# Split report: {lesson} ({lang}, {voice})", "", f"Take: `{take.name}` · {info['gaps_found']} pauses found · speech {info['speech_start']:.2f}–{info['speech_end']:.2f} s · threshold {info['threshold_db']:.1f} dBFS", ""]
    if info["cuts"]:
        lines += [f"Cut ranges applied: {info['cuts']} (times below are after cutting)", ""]
    lines += ["Listen to any line marked ⚠: its length is far from what the script predicts, so a boundary may be in the wrong place.", "", "| # | Cue | Start | End | Length | vs expected | Text |", "|---|---|---|---|---|---|---|"]
    for i, s in enumerate(segs, 1):
        bad = not (0.6 <= s.ratio <= 1.6)
        if bad:
            flags.append(f"line {i} ({s.cue}) is {s.ratio:.2f}× its expected length")
        lines.append(f"| {i} | `{s.cue}` | {s.start:.2f} | {s.end:.2f} | {s.end - s.start:.2f} s | {'⚠ ' if bad else ''}{s.ratio:.2f}× | {s.text} |")
    lines += ["", "## Checks", "", *([f"- ⚠ {f}" for f in flags] or ["- ✓ every line length is plausible"]), ""]
    return "\n".join(lines), flags


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("take", type=Path)
    ap.add_argument("--lesson", default="kmeans")
    ap.add_argument("--lang", default="en")
    ap.add_argument("--voice", default="alyzande")
    ap.add_argument("--min-gap", type=float, default=0.7, help="shortest pause that can be a line break (s)")
    ap.add_argument("--no-normalise", action="store_true")
    a = ap.parse_args(argv)

    review = ROOT / "review" / a.lesson / a.lang
    cues = json.loads((review / "tts-input.json").read_text())["cues"]
    ov_path = review / f"split-{a.voice}.overrides.json"
    overrides = json.loads(ov_path.read_text()) if ov_path.exists() else {}

    x = read_raw(a.take) if a.no_normalise else normalise(a.take)
    segs, clips, info = split(x, cues, overrides, min_gap=a.min_gap)

    out = ROOT / "public" / "audio" / a.lang / a.lesson / a.voice
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.wav"):
        old.unlink()
    manifest = {}
    for s, clip in zip(segs, clips):
        write_wav(out / f"{s.cue}.wav", clip)
        manifest[s.cue] = {"file": f"audio/{a.lang}/{a.lesson}/{a.voice}/{s.cue}.wav", "durationSec": round(len(clip) / SR, 3)}
    (out / "manifest.json").write_text(json.dumps(manifest, indent=1) + "\n")

    md, flags = report(a.lesson, a.lang, a.voice, a.take, segs, info)
    (review / f"split-{a.voice}.md").write_text(md)
    print(f"{len(clips)} clips → {out.relative_to(ROOT)}  ·  report → {(review / f'split-{a.voice}.md').relative_to(ROOT)}")
    for f in flags:
        print("  ⚠", f)
    return 0


if __name__ == "__main__":
    sys.exit(main())
