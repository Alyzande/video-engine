"""Attention and transformers lesson data (illustrative).

Run:  python3 compute/run.py attention
Out:  data/generated/attention.json

No model is trained for this lesson. The word positions on the 2-D embedding map, the keys, the
query for "it" and the output shares are set by hand to illustrate the mechanism. Everything
derived from them is computed, so the numbers on screen agree with each other:
- scores = query . key / sqrt(d), weights = softmax(scores), which add up to 1;
- the new meaning of "it" = the weighted blend of the words' values (their map positions);
- links = (number of words) squared.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

MESSAGE = ["The", "boiler", "in", "the", "kitchen", "is", "leaking", "and", "it", "keeps", "banging"]
IT = MESSAGE.index("it")

# Keys (d = 3): roughly "a thing that can break", "a place", "something happening".
KEYS = {
    "The": [0, 0, 0], "boiler": [1.0, 0.1, 0], "in": [0, 0.1, 0], "the": [0, 0, 0], "kitchen": [0.3, 1.0, 0],
    "is": [0, 0, 0.2], "leaking": [0.1, 0, 1.0], "and": [0, 0, 0], "it": [0.2, 0, 0], "keeps": [0, 0, 0.4],
    "banging": [0.1, 0, 0.8],
}
QUERY_IT = [6.0, 1.5, 0.6]

# 2-D embedding map (illustrative positions, 0-1). Message words plus neighbours for the clusters.
MAP = {
    "boiler": (0.72, 0.70), "radiator": (0.84, 0.78), "heating": (0.70, 0.84), "pipe": (0.86, 0.62),
    "leak": (0.24, 0.78), "drip": (0.14, 0.86), "damp": (0.12, 0.70), "leaking": (0.30, 0.66),
    "window": (0.74, 0.22), "door": (0.86, 0.30), "lock": (0.84, 0.12),
    "kitchen": (0.22, 0.26), "bathroom": (0.12, 0.36), "bedroom": (0.30, 0.14),
    "The": (0.40, 0.48), "the": (0.40, 0.48), "in": (0.36, 0.40), "is": (0.50, 0.36), "and": (0.56, 0.44),
    "it": (0.48, 0.54), "keeps": (0.62, 0.36), "banging": (0.64, 0.50),
}
CLUSTERS = [
    {"key": "heating", "words": ["boiler", "radiator", "heating", "pipe"]},
    {"key": "water", "words": ["leak", "drip", "damp"]},
    {"key": "openings", "words": ["window", "door", "lock"]},
    {"key": "rooms", "words": ["kitchen", "bathroom", "bedroom"]},
]
# Other heads (illustrative): who links to whom.
HEADS = [
    {"key": "refers", "from": "it", "to": "boiler"},
    {"key": "where", "from": "boiler", "to": "kitchen", "weight": 0.58},
    {"key": "wrong", "from": "boiler", "to": "leaking", "weight": 0.47},
]
TRADES = {"heating": 0.81, "plumber": 0.12, "electrician": 0.05, "carpenter": 0.02}
EMBED_BOILER = [0.42, -1.30, 0.77, 0.05, -0.61, 1.12, 0.33, -0.08]

CONFIG = {"message": MESSAGE, "query": QUERY_IT, "lengths": [10, 100, 1000]}


def build(config: dict = CONFIG) -> dict:
    d = len(QUERY_IT)
    q = np.array(QUERY_IT)
    K = np.array([KEYS[w] for w in MESSAGE], float)
    scores = K @ q / np.sqrt(d)
    w = np.exp(scores - scores.max())
    w /= w.sum()
    V = np.array([MAP[w_] for w_ in MESSAGE], float)
    blend = w @ V
    order = np.argsort(-w, kind="stable")
    heads = []
    for h in HEADS:
        heads.append({**h, "weight": float(w[MESSAGE.index("boiler")]) if h["key"] == "refers" else h["weight"]})
    words = [{"word": k, "x": v[0], "y": v[1]} for k, v in MAP.items() if k not in ("The",)]
    return {
        "provenance": provenance(),
        "config": config,
        "message": MESSAGE, "it": IT, "d": d,
        "query": QUERY_IT,
        "keys": [[float(v) for v in KEYS[w_]] for w_ in MESSAGE],
        "scores": [float(s) for s in scores],
        "weights": [float(v) for v in w],
        "order": [int(i) for i in order],
        "wBoiler": float(w[MESSAGE.index("boiler")]), "wKitchen": float(w[MESSAGE.index("kitchen")]),
        "wLeaking": float(w[MESSAGE.index("leaking")]),
        "wOthers": float(1 - w[[MESSAGE.index(x) for x in ("boiler", "kitchen", "leaking")]].sum()),
        "map": words, "clusters": CLUSTERS,
        "itBefore": list(MAP["it"]), "itAfter": [float(blend[0]), float(blend[1])],
        "embedBoiler": EMBED_BOILER,
        "heads": heads,
        "trades": [{"key": k, "share": v} for k, v in TRADES.items()],
        "lengths": [{"n": n, "links": n * n} for n in config["lengths"]],
    }
