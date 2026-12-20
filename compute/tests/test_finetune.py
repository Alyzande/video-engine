"""Consistency tests for the fine-tuning vs prompting lesson (illustrative figures)."""
from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import finetune as topic  # noqa: E402


def test_story_order():
    d = topic.build()
    assert d["illustrative"] is True
    assert d["acceptZero"] < d["acceptFew"] < d["acceptFine"]
    # examples make the prompt longer; fine-tuning makes it shorter
    assert d["tokensFine"] < d["tokensZero"] < d["tokensFew"]
    assert d["monthTokensFew"] == d["tokensFew"] * d["headlinesPerMonth"]
    assert d["nExamplesFine"] > 100 * d["nExamplesPrompt"]
