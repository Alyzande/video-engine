"""Tokenisation lesson data.

Run:  python3 compute/run.py tokenise
Out:  data/generated/tokenise.json

A small byte-pair encoding (BPE) tokeniser, trained here on made-up holiday cottage reviews.

Corpus: `nEnglish` English reviews and `nGerman` German ones, built from templates (so the tokeniser
is "trained mostly on English"). Words are split on spaces and punctuation; each word starts as single
characters plus an end-of-word marker, and the most frequent neighbouring pair is merged into a new
token, `merges` times (Sennrich et al., 2016). Unseen characters stay as single characters.

Everything shown on screen is computed here: the splits, the token IDs, the counts.
"""
from __future__ import annotations

import re
from collections import Counter

import numpy as np

from edu.common import provenance

EOW = "</w>"

CONFIG = {
    "seed": 0,
    "nEnglish": 4000,
    "nGerman": 200,
    "merges": 1500,
    "review": "Cosiest cottage ever, though the wifi was unreliable.",
    "german": "Gemütlichstes Cottage überhaupt, aber das WLAN war unzuverlässig.",
    "newWord": "unbookable",
    "price": "£1,249.99",
    "letters": "strawberry",
    # a different tokeniser (trained mostly on German), for the mismatch example
    "otherSeed": 1,
    "otherEnglish": 300,
    "otherGerman": 3000,
    "otherMerges": 1500,
}

EN = {
    "open": ["Lovely", "Beautiful", "Charming", "Cosy", "Peaceful", "Spotless", "Wonderful", "Quiet", "Comfortable", "Perfect",
             "Friendliest", "Tidiest", "Quietest", "Loveliest", "Prettiest", "Comfiest", "Happiest", "Sunniest", "Cleanest", "Warmest"],
    "thing": ["cottage", "stay", "place", "little cottage", "holiday", "barn", "retreat", "week away", "weekend", "cabin"],
    "tail": ["ever", "we have had", "in years", "in the valley", "on the coast", "for a family", "for dogs", "by far"],
    "feature": ["the wifi was reliable", "the wifi was fast", "the wifi was slow", "the wifi was patchy", "the beds were comfy",
                "the kitchen was well equipped", "the host was friendly", "the host was helpful", "the log burner was lovely",
                "the hot tub was warm", "the garden was pretty", "the views were stunning", "the shower was powerful",
                "the heating was reliable", "the parking was easy", "the walks were beautiful", "the pub was nearby",
                "the welcome hamper had fresh bread", "the farm shop sold berries", "we went blackberry picking",
                "the farm shop sold raspberry jam", "the children played on straw bales", "the barn had a straw roof", "the hay and straw smelt lovely",
                "we bought straw hats at the market", "the ponies had fresh straw", "the straw lamp shades were charming",
                "the blueberry muffins were delicious", "the bookcase was full", "we booked again", "booking was simple",
                "the price was fair", "the price was reasonable", "everything was available", "the towels were soft"],
    "neg": ["unfortunately the bins were full", "the bathroom was untidy", "the oven was unclean", "the noise was unusual",
            "the gate was unlocked", "the host was unhelpful", "the road was uneven", "we were unhappy with the hot tub",
            "the sofa was uncomfortable", "the lane was unlit at night"],
    "join": ["though", "but", "and", "although", "while"],
    "end": [".", "!", "."],
}

DE = {
    "open": ["Schönes", "Gemütliches", "Ruhiges", "Sauberes", "Wunderbares", "Perfektes"],
    "thing": ["Cottage", "Ferienhaus", "Häuschen"],
    "tail": ["am Meer", "im Tal", "für Familien", "für Hunde"],
    "feature": ["das WLAN war schnell", "die Betten waren bequem", "die Küche war gut ausgestattet", "der Gastgeber war freundlich",
                "der Garten war schön", "die Aussicht war herrlich", "die Dusche war stark", "das Parken war einfach"],
    "join": ["aber", "und"],
}


def make_corpus(config: dict = CONFIG) -> list[str]:
    r = np.random.default_rng(config["seed"])
    pick = lambda xs: xs[int(r.integers(len(xs)))]  # noqa: E731
    texts = []
    for _ in range(config["nEnglish"]):
        s = f"{pick(EN['open'])} {pick(EN['thing'])} {pick(EN['tail'])}, {pick(EN['join'])} {pick(EN['feature'])}"
        if r.uniform() < 0.35:
            s += f" and {pick(EN['neg'])}"
        if r.uniform() < 0.12:
            s += f". We paid £{int(r.integers(2, 13))}{int(r.integers(0, 10))}0 for the week"
        texts.append(s + pick(EN["end"]))
    for _ in range(config["nGerman"]):
        texts.append(f"{pick(DE['open'])} {pick(DE['thing'])} {pick(DE['tail'])}, {pick(DE['join'])} {pick(DE['feature'])}.")
    return texts


WORD = re.compile(r"[^\W\d_]+|\d|[^\w\s]", re.UNICODE)


def words(text: str) -> list[str]:
    """Split into words, single digits and punctuation marks. Case is kept."""
    return WORD.findall(text)


def train(corpus: list[str], n_merges: int):
    freq = Counter(w for t in corpus for w in words(t))
    split = {w: tuple(w) + (EOW,) for w in freq}
    base = sorted({c for w in freq for c in w} | {EOW})
    merges: list[tuple[str, str, int]] = []
    for _ in range(n_merges):
        pairs: Counter = Counter()
        for w, f in freq.items():
            s = split[w]
            for a, b in zip(s, s[1:]):
                pairs[(a, b)] += f
        if not pairs:
            break
        (a, b), count = max(pairs.items(), key=lambda kv: (kv[1], kv[0]))
        merges.append((a, b, int(count)))
        for w in freq:
            s = split[w]
            if a not in s:
                continue
            out, i = [], 0
            while i < len(s):
                if i < len(s) - 1 and s[i] == a and s[i + 1] == b:
                    out.append(a + b)
                    i += 2
                else:
                    out.append(s[i])
                    i += 1
            split[w] = tuple(out)
    vocab = base + [a + b for a, b, _ in merges]
    return merges, vocab, freq


def encode_word(word: str, merges) -> list[str]:
    s = list(word) + [EOW]
    for a, b, _ in merges:
        if a not in s:
            continue
        out, i = [], 0
        while i < len(s):
            if i < len(s) - 1 and s[i] == a and s[i + 1] == b:
                out.append(a + b)
                i += 2
            else:
                out.append(s[i])
                i += 1
        s = out
    if len(s) > 1 and s[-1] == EOW:  # a pair never seen in training: attach the marker to the last piece
        s = s[:-2] + [s[-2] + EOW]
    return s


def encode(text: str, merges) -> list[str]:
    return [t for w in words(text) for t in encode_word(w, merges)]


def show(token: str) -> str:
    """Token as displayed: the end-of-word marker dropped."""
    return token[: -len(EOW)] if token.endswith(EOW) else token


def build(config: dict = CONFIG) -> dict:
    corpus = make_corpus(config)
    merges, vocab, freq = train(corpus, config["merges"])
    index = {t: i for i, t in enumerate(vocab)}
    ids = lambda toks: [index.get(t, -1) for t in toks]  # noqa: E731

    rev = encode(config["review"], merges)
    de = encode(config["german"], merges)
    price = encode(config["price"], merges)
    new = encode_word(config["newWord"], merges)
    letters = encode_word(config["letters"], merges)

    other_merges, other_vocab, _ = train(make_corpus({**config, "seed": config["otherSeed"], "nEnglish": config["otherEnglish"], "nGerman": config["otherGerman"]}),
                                         config["otherMerges"])
    other_index = {t: i for i, t in enumerate(other_vocab)}
    other = encode(config["review"], other_merges)

    word_vocab = set(freq)
    rev_words = words(config["review"])
    # First merges between letters (pairs that don't involve the end-of-word marker), for the animation.
    first = [{"a": a, "b": b, "count": c, "merged": a + b} for a, b, c in merges if EOW not in a + b][:8]
    cottage_step = next((i for i, (a, b, _) in enumerate(merges) if a + b == "cottage" + EOW), -1)
    return {
        "nReviews": len(corpus),
        "nEnglish": config["nEnglish"],
        "nGerman": config["nGerman"],
        "nWordsCorpus": int(sum(freq.values())),
        "nWordTypes": len(word_vocab),
        "nBase": len(vocab) - len(merges),
        "nMerges": len(merges),
        "vocabSize": len(vocab),
        "review": config["review"],
        "reviewWords": rev_words,
        "reviewWordKnown": [w in word_vocab for w in rev_words],
        "nChars": len(config["review"]),
        "chars": list(config["review"]),
        "tokens": [show(t) for t in rev],
        "tokenEnd": [t.endswith(EOW) for t in rev],
        "ids": ids(rev),
        "nTokens": len(rev),
        "newWord": config["newWord"],
        "newKnown": config["newWord"] in word_vocab,
        "newTokens": [show(t) for t in new],
        "idCottage": index.get("cottage" + EOW, -1),
        "firstMerges": first,
        "cottageStep": cottage_step + 1,
        "german": config["german"],
        "germanTokens": [show(t) for t in de],
        "germanEnd": [t.endswith(EOW) for t in de],
        "nEn": len(rev),
        "nDe": len(de),
        "germanWords": len(words(config["german"])),
        "price": config["price"],
        "priceTokens": [show(t) for t in price],
        "nPrice": len(price),
        "letters": config["letters"],
        "letterTokens": [show(t) for t in letters],
        "letterInCorpus": config["letters"] in word_vocab,
        "nStraw": len(letters),
        "nR": config["letters"].count("r"),
        "otherTokens": [show(t) for t in other],
        "otherIds": [other_index.get(t, -1) for t in other],
        # our IDs read back with the other tokeniser's vocabulary
        "misread": [show(other_vocab[i]) if 0 <= i < len(other_vocab) else "?" for i in ids(rev)],
        "examples": corpus[:3],
        "config": config,
        "provenance": provenance(),
    }
