"""A voice can run two lines together with no pause. The recut step then asks for a cut at an exact
point; the splitter must honour it (snap=0.1) instead of jumping to a pause up to 0.5 s away."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import split_take as st  # noqa: E402


def _take():
    rng = np.random.default_rng(1)
    speech = lambda s: (rng.normal(0, 0.2, int(s * st.SR))).astype(np.float32)
    silence = lambda s: np.zeros(int(s * st.SR), np.float32)
    # line A (2 s), no pause, line B (1 s) a 0.3 s pause 0.2 s into B, then line C (2 s)
    x = np.concatenate([silence(0.5), speech(2.0), speech(0.2), silence(0.3), speech(0.8), silence(0.6), speech(2.0), silence(0.5)])
    cues = [{"id": "a", "text": "a" * 40}, {"id": "b", "text": "b" * 20}, {"id": "c", "text": "c" * 40}]
    return x, cues


def test_exact_point_is_kept_with_small_snap():
    x, cues = _take()
    segs, _, _ = st.split(x, cues, overrides={"boundaries": [2.5, 4.1]}, min_gap=0.04, snap=0.1)
    assert abs(segs[0].end - 2.5) < 0.02 and abs(segs[1].start - 2.5) < 0.02


def test_default_snap_moves_to_the_nearby_pause():
    x, cues = _take()
    segs, _, _ = st.split(x, cues, overrides={"boundaries": [2.5, 4.1]}, min_gap=0.04)
    assert segs[0].end > 2.65  # jumped to the pause at 2.7–3.0 s: the old behaviour the recut step avoids
