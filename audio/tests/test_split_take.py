"""Splitter tests on synthetic 'speech': modulated noise bursts with known line boundaries."""
import json
import sys
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import split_take as st  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
CUES = json.loads((ROOT / "review/kmeans/en/tts-input.json").read_text())["cues"]
SR = st.SR


def burst(rng, dur, short_pauses=()):
    """Syllable-like noise: 4 Hz amplitude modulation, ~-20 dBFS, with optional internal pauses (start, len)."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    env = 0.55 + 0.45 * np.abs(np.sin(2 * np.pi * 2.0 * t + rng.uniform(0, 3)))
    x = rng.normal(0, 0.1, n) * env
    for s, ln in short_pauses:
        x[int(s * SR): int((s + ln) * SR)] = 0
    return x


def make_take(seed=1, mid_pause=None, fluff=False):
    """Returns (audio, true line spans [(start, end)])."""
    rng = np.random.default_rng(seed)
    w = st.expected_weights([c["text"] for c in CUES])
    durs = w / w.mean() * 3.0 * rng.uniform(0.8, 1.25, len(w))
    parts, spans, t = [np.zeros(int(3.0 * SR))], [], 3.0
    cut = None
    for i, d in enumerate(durs):
        if fluff and i == 5:  # a false start, then a pause, then the real line
            fs = 1.1
            parts += [burst(rng, fs), np.zeros(int(1.6 * SR))]
            cut = [t - 0.3, t + fs + 1.0]
            t += fs + 1.6
        pauses = [(d * 0.4, 0.3)]  # breaths inside a line are always shorter than min_gap
        if mid_pause is not None and i == mid_pause:
            pauses.append((d * 0.65, 0.85))  # a long hesitation inside a line
        parts.append(burst(rng, d, pauses))
        spans.append((t, t + d))
        t += d
        gap = rng.uniform(1.2, 1.9)
        parts.append(np.zeros(int(gap * SR)))
        t += gap
    x = np.concatenate(parts + [np.zeros(int(3.0 * SR))]).astype(np.float32)
    x += rng.normal(0, 0.0008, len(x)).astype(np.float32)  # room noise ≈ -62 dBFS
    return x, spans, cut


def check(segs, spans, tol=0.06):
    assert [s.cue for s in segs] == [c["id"] for c in CUES]
    for s, (a, b) in zip(segs, spans):
        assert abs(s.start - a) < tol, (s.cue, s.start, a)
        assert abs(s.end - b) < tol, (s.cue, s.end, b)


def test_clean_take_splits_exactly():
    x, spans, _ = make_take(seed=1)
    segs, clips, info = st.split(x, CUES)
    check(segs, spans)
    assert len(clips) == len(CUES)
    assert all(np.abs(c).max() <= 1.0 for c in clips)


@pytest.mark.parametrize("seed", [2, 3, 4])
def test_long_hesitation_inside_a_line_is_not_a_break(seed):
    x, spans, _ = make_take(seed=seed, mid_pause=10)
    segs, _, info = st.split(x, CUES)
    assert info["gaps_found"] == len(CUES)  # one more pause than line breaks
    check(segs, spans)


def test_fluffed_line_removed_with_cut_override():
    x, spans, cut = make_take(seed=5, fluff=True)
    removed = cut[1] - cut[0]
    segs, _, _ = st.split(x, CUES, {"cut": [cut]})
    shifted = [(a - removed, b - removed) if a > cut[1] else (a, b) for a, b in spans]
    check(segs, shifted)


def test_forced_boundaries_override():
    x, spans, _ = make_take(seed=6)
    forced = [(spans[i][1] + spans[i + 1][0]) / 2 for i in range(len(spans) - 1)]
    segs, _, _ = st.split(x, CUES, {"boundaries": forced})
    check(segs, spans)


def test_too_few_pauses_is_a_clear_error():
    rng = np.random.default_rng(7)
    x = np.concatenate([np.zeros(SR), burst(rng, 20.0), np.zeros(SR)]).astype(np.float32)
    with pytest.raises(ValueError, match="only 0 pauses"):
        st.split(x, CUES)


def test_clips_do_not_overlap_and_are_padded():
    x, spans, _ = make_take(seed=8)
    segs, clips, _ = st.split(x, CUES)
    for s, c in zip(segs, clips):
        assert len(c) / SR >= (s.end - s.start) + 0.25  # 0.10 s before + 0.20 s after, minus rounding
        assert c[0] == 0 and c[-1] == 0  # faded


def test_normalise_and_wav_roundtrip(tmp_path):
    x, _, _ = make_take(seed=9)
    src = tmp_path / "take.wav"
    st.write_wav(src, x * 0.2)  # a quiet recording
    y = st.normalise(src)
    assert abs(len(y) - len(x)) < SR * 0.1
    assert np.abs(y).max() <= 10 ** (-1.5 / 20) + 0.01  # true-peak ceiling
    assert np.sqrt(np.mean(y ** 2)) > 3 * np.sqrt(np.mean((x * 0.2) ** 2))  # it got louder
    segs, _, _ = st.split(y, CUES)
    assert len(segs) == len(CUES)

