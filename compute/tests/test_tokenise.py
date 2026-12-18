"""Correctness tests for the tokenisation lesson: the tokens rebuild the text, the IDs index the
vocabulary, rare words split into familiar parts, merges are applied most-frequent first, and the
German and price strings need more tokens than the English review."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import tokenise as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_tokens_rebuild_words(d):
    words = topic.words(d["review"])
    rebuilt, cur = [], ""
    for t, end in zip(d["tokens"], d["tokenEnd"]):
        cur += t
        if end:
            rebuilt.append(cur)
            cur = ""
    assert rebuilt == words
    assert d["nTokens"] == len(d["ids"]) < d["nChars"]
    assert all(0 <= i < d["vocabSize"] for i in d["ids"])


def test_rare_words_split(d):
    assert not d["newKnown"] and d["newTokens"] == ["un", "book", "able"]
    i = d["reviewWords"].index("unreliable")
    assert not d["reviewWordKnown"][i]
    assert "un" in d["tokens"] and "reliable" in d["tokens"]
    assert "cottage" in d["tokens"]


def test_merges_greedy(d):
    counts = [m["count"] for m in d["firstMerges"]]
    assert counts == sorted(counts, reverse=True)
    assert d["firstMerges"][0]["merged"] == "th"


def test_other_languages_and_numbers_cost_more(d):
    assert d["nDe"] > 2 * d["nEn"]
    assert d["nPrice"] == len(d["price"])  # every character its own token
    assert not d["letterInCorpus"] and len(d["letterTokens"]) > 1 and "".join(d["letterTokens"]) == d["letters"]


def test_unseen_characters_kept():
    merges, vocab, _ = topic.train(["abc abd"], 10)
    assert topic.encode("abz", merges)[-1] == "z" + topic.EOW
