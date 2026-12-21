"""When a whole-script take has pauses too short for the splitter, the cut points are estimated from
the expected line lengths and snapped to the nearby pause, so no extra TTS requests are needed."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import split_take as st  # noqa: E402
from tts_google import estimated_split  # noqa: E402


def test_short_pauses_are_found_from_the_line_lengths():
    rng = np.random.default_rng(0)
    texts = ["Here are forty flats.", "Bigger flats cost more to rent, every month.", "But how much more?",
             "Linear regression draws the straight line that best follows the data, point by point.", "That's it."]
    cues = [{"id": f"c{i}", "text": t} for i, t in enumerate(texts)]
    w = st.expected_weights(texts)
    lens = w / w.sum() * 20.0 * rng.uniform(0.85, 1.15, len(w))  # seconds of "speech" per line, ±15 %
    parts, bounds, t = [np.zeros(int(0.5 * st.SR), np.float32)], [], 0.5
    for i, L in enumerate(lens):
        n = int(L * st.SR)
        env = 0.6 + 0.4 * np.abs(np.sin(np.linspace(0, 40 * L, n)))  # syllable-like loudness changes
        parts.append((rng.normal(0, 0.2, n) * env).astype(np.float32))
        t += L
        if i < len(lens) - 1:
            parts.append(np.zeros(int(0.12 * st.SR), np.float32))  # a pause too short for min_gap 0.18
            bounds.append((t, t + 0.12))
            t += 0.12
    parts.append(np.zeros(int(0.5 * st.SR), np.float32))
    x = np.concatenate(parts)
    try:
        st.split(x, cues, min_gap=0.18)
        raise AssertionError("the plain splitter should not find these short pauses")
    except ValueError:
        pass
    clips = estimated_split(x, cues)
    assert len(clips) == len(cues)
    for clip, L in zip(clips, lens):  # each clip holds its line (plus small margins), not a neighbour's
        assert abs(len(clip) / st.SR - L) < 0.45, (len(clip) / st.SR, L)
