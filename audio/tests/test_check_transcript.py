"""The listen-back comparison flags words added or dropped at either end of a clip (a block split in
the wrong place) and markup read aloud, but not numbers written as digits or -ise/-ize spellings."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from check_transcript import problems  # noqa: E402


def test_clean_clip_passes():
    assert problems("It costs £115 and 85% of them.", "It costs one hundred and fifteen pounds and eighty-five percent of them.") == []
    assert problems("It loses which pixels are neighbors, in the center.", "It loses which pixels are neighbours, in the centre.") == []
    assert problems("Follow for more machine learning visualized.", "Follow for more machine learning, visualised.") == []


def test_edges_flagged():
    assert problems("So that raises £3,799.", "That raises three thousand seven hundred and ninety-nine pounds.") == ['added "so"']
    script = "It has a neat meaning. Random guessing scores zero point five."
    assert problems("Here it's 0.85. It has a neat meaning.", script) == ['added "here it"', 'dropped "random guessing scores"']


def test_markup_flagged():
    assert 'said "pause"' in problems("Hello long pause world", "Hello world")
