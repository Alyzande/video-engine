"""Naive Bayes lesson data.

Run:  python3 compute/run.py nbayes
Out:  data/generated/nbayes.json

Simulated messages to a broadband provider's help desk, built from short billing and fault
phrases (with random details), each labelled by the team that handled it. Some messages raise both
a billing and a fault issue; the team that handled them is the main issue, so no model can route
every message correctly.

Model: scikit-learn's CountVectorizer + MultinomialNB (alpha = 1, add-one smoothing), trained on 75%
of the messages and tested on the rest. For the example message the log-probabilities are added up
by hand, word by word, and checked against the model.
"""
from __future__ import annotations

import numpy as np
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB

from edu.common import provenance

BILLING = [
    "I was charged twice {when}",
    "can I get a refund for {when}",
    "why has my bill gone up {when}",
    "my direct debit went out twice {when}",
    "the invoice shows the wrong price",
    "I was overcharged {when}",
    "please refund the extra payment",
    "my discount is missing from the bill",
    "I want to cancel my contract",
    "the payment failed but you still charged me",
    "I need a copy of my invoice",
    "the price went up without warning",
    "you charged me for a month I cancelled",
    "please change my payment date",
]
FAULT = [
    "my router keeps dropping the connection",
    "the broadband is really slow {when}",
    "the wifi signal is weak upstairs",
    "the router light is flashing red",
    "no internet {when}",
    "the engineer did not turn up {when}",
    "connection keeps dropping {when}",
    "speed is far below what I pay for",
    "the router keeps restarting {when}",
    "my landline has no dial tone",
    "the wifi keeps disconnecting {when}",
    "pages will not load {when}",
    "the router light keeps flashing",
    "the connection drops every evening",
    "the connection was down twice {when}",
    "my wifi was cutting out {when}",
    "the engineer was meant to come {when}",
    "my broadband has stopped working",
    "the line was dead twice {when}",
]
WHEN_BILLING = ["this month", "again", "this week", ""]
WHEN_FAULT = ["today", "since yesterday", "again", "every evening", "this week", ""]
# Fault phrases allowed inside mixed messages (none with "flashing", so that word never appears in billing).
MIXED_FAULT = [0, 1, 4, 6, 9, 10, 11]
MIXED_BILLING = [0, 1, 2, 5, 6]

CONFIG = {
    "seed": 20261223,
    "n": 2000,
    "shareBilling": 0.42,
    "mixedShare": 0.12,
    "mixedMainBilling": 0.5,
    "testShare": 0.25,
    "alpha": 1.0,
    "example": "I was charged twice and my router keeps dropping",
    "barWords": ["refund", "charged", "bill", "payment", "router", "slow", "dropping", "wifi"],
    "smoothWord": "flashing",
    "feed": 7,
}


def _fill(rng, t, when):
    return " ".join(t.format(when=rng.choice(when)).split())


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    texts, labels, mixed = [], [], []
    for _ in range(config["n"]):
        if rng.uniform() < config["mixedShare"]:
            b = _fill(rng, BILLING[rng.choice(MIXED_BILLING)], WHEN_BILLING)
            f = _fill(rng, FAULT[rng.choice(MIXED_FAULT)], WHEN_FAULT)
            text = f"{b} and {f}" if rng.uniform() < 0.5 else f"{f} and {b}"
            lab = "billing" if rng.uniform() < config["mixedMainBilling"] else "fault"
            mixed.append(True)
        elif rng.uniform() < config["shareBilling"]:
            text, lab = _fill(rng, BILLING[rng.integers(len(BILLING))], WHEN_BILLING), "billing"
            mixed.append(False)
        else:
            text, lab = _fill(rng, FAULT[rng.integers(len(FAULT))], WHEN_FAULT), "fault"
            mixed.append(False)
        texts.append(text[0].upper() + text[1:])
        labels.append(lab)
    y = np.array([1 if l == "fault" else 0 for l in labels])
    idx = np.arange(len(texts))
    tr, te = train_test_split(idx, test_size=config["testShare"], random_state=0, stratify=y)
    vec = CountVectorizer()
    Xtr = vec.fit_transform([texts[i] for i in tr])
    Xte = vec.transform([texts[i] for i in te])
    nb = MultinomialNB(alpha=config["alpha"]).fit(Xtr, y[tr])
    vocab = vec.vocabulary_
    acc = float((nb.predict(Xte) == y[te]).mean())

    # Word shares (messages containing the word), training set.
    def share(word, cls):
        rows = [texts[i].lower().split() for i in tr if y[i] == cls]
        return float(np.mean([word in r for r in rows]))

    bars = [{"word": w, "billing": share(w, 0), "fault": share(w, 1)} for w in config["barWords"]]

    # Example: add up log-probabilities word by word.
    logp = nb.feature_log_prob_  # [class, word]
    prior = nb.class_log_prior_
    analyser = vec.build_analyzer()
    toks = analyser(config["example"])
    contrib = []
    for t in toks:
        j = vocab.get(t)
        if j is None:
            continue
        contrib.append({"word": t, "llr": float(logp[1, j] - logp[0, j])})  # > 0 pulls towards fault
    priorLogOdds = float(prior[1] - prior[0])
    total = priorLogOdds + sum(c["llr"] for c in contrib)
    pFault = float(1 / (1 + np.exp(-total)))
    pModel = float(nb.predict_proba(vec.transform([config["example"]]))[0, 1])
    cum = [priorLogOdds]
    for c in contrib:
        cum.append(cum[-1] + c["llr"])

    # Smoothing: a word never seen in billing training messages.
    sw = config["smoothWord"]
    j = vocab[sw]
    counts = nb.feature_count_  # raw counts per class
    totals = counts.sum(1)
    V = counts.shape[1]
    smooth = {
        "word": sw,
        "countBilling": int(counts[0, j]), "countFault": int(counts[1, j]),
        "totalBilling": int(totals[0]), "totalFault": int(totals[1]),
        "vocab": int(V),
        "rawBilling": float(counts[0, j] / totals[0]), "rawFault": float(counts[1, j] / totals[1]),
        "smoothBilling": float((counts[0, j] + 1) / (totals[0] + V)), "smoothFault": float((counts[1, j] + 1) / (totals[1] + V)),
    }

    # "Naive": how often "dropping" appears given "router", in fault messages.
    fr = [texts[i].lower().split() for i in tr if y[i] == 1]
    withRouter = [r for r in fr if "router" in r]
    pDropGivenRouter = float(np.mean(["dropping" in r for r in withRouter]))
    pDrop = float(np.mean(["dropping" in r for r in fr]))

    # Feed: first messages of the test set, with the model's routing.
    seen, clear, mixd = set(), [], []
    for i in te:
        if texts[i] in seen or len(texts[i]) < 18:
            continue
        seen.add(texts[i])
        (mixd if mixed[i] else clear).append(int(i))
    feedIdx = clear[: config["feed"] - 2] + mixd[:2]
    pred = nb.predict(vec.transform([texts[i] for i in feedIdx]))
    feed = [{"text": texts[i], "label": labels[i], "pred": "fault" if p else "billing", "mixed": bool(mixed[i])} for i, p in zip(feedIdx, pred)]
    nMixedTest = int(sum(mixed[i] for i in te))
    accClear = float((nb.predict(Xte) == y[te])[[not mixed[i] for i in te]].mean())

    return {
        "provenance": provenance(),
        "config": config,
        "n": len(texts),
        "nTrain": int(len(tr)), "nTest": int(len(te)),
        "shareBilling": float(1 - y.mean()),
        "accuracy": acc,
        "accuracyClear": accClear,
        "nMixedTest": nMixedTest,
        "bars": bars,
        "pRefundBilling": bars[0]["billing"], "pRefundFault": bars[0]["fault"],
        "example": config["example"],
        "contrib": contrib,
        "priorLogOdds": priorLogOdds,
        "cumLogOdds": cum,
        "pFault": pFault,
        "pFaultModel": pModel,
        "smooth": smooth,
        "pDropGivenRouter": pDropGivenRouter, "pDrop": pDrop,
        "feed": feed,
        "vocabSize": int(V),
    }
