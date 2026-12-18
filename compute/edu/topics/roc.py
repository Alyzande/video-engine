"""ROC curves and AUC lesson data.

Run:  python3 compute/run.py roc
Out:  data/generated/roc.json

Simulated charity supporters and whether each gave to a winter appeal. Columns: years supporting,
months since last gift, gifts in the last three years, age, came to an event, pays by direct debit.
Giving is drawn from a logistic model of those columns, so the scores are genuinely informative but
far from perfect.

Half the supporters (last year's appeal) train a logistic regression; the other half, the list the
charity scores this year, is what every number on screen is counted on. The ROC curve and AUC are
scikit-learn's roc_curve / roc_auc_score on that list. The pair check draws random giver/non-giver
pairs; the exact pair count (Mann-Whitney U / (n1 n0)) equals the AUC.

The money step: each letter costs `cost`, each giver who gets one gives `gift` on average. For every
cut-off, net = gift * givers reached - cost * letters sent; the best cut-off is the largest net.

The limitations scene fits two smaller models on different columns: A (giving history: years,
months, gifts, age) and B (direct debit, event, age). Their AUCs are almost equal but their curves
cross: B finds the direct-debit givers at the very top of its list, A does better further down.
"""
from __future__ import annotations

import numpy as np
from scipy import stats
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score, roc_curve
from sklearn.model_selection import train_test_split

from edu.common import provenance

CONFIG = {
    "seed": 1,
    "n": 8000,              # supporters simulated; half train, half are this year's list
    "ddShare": 0.08,
    "ddBoost": 3.5,
    "historyScale": 1.3,
    "t1": 0.2,              # the example cut-off in scene 2 (model score)
    "cost": 2.0,            # £ per letter (print and post)
    "gift": 15.0,           # £ average gift
    "binWidth": 0.05,
    "grid": 201,            # cut-offs for the traced curve, evenly spaced in share of list written to
    "pairs": 10000,
    "showPairs": 8,
    "colsA": ["years", "months", "gifts", "age"],
    "colsB": ["dd", "event", "age"],
}
COLS = ["years", "months", "gifts", "age", "event", "dd"]


def simulate(config: dict = CONFIG):
    rng = np.random.default_rng(config["seed"])
    n = config["n"]
    years = rng.gamma(2.0, 2.5, n)
    months = rng.exponential(14, n)
    gifts = rng.poisson(1 + 0.25 * years)
    age = rng.normal(55, 15, n).clip(18, 95)
    event = (rng.uniform(size=n) < 0.15).astype(float)
    dd = (rng.uniform(size=n) < config["ddShare"]).astype(float)
    sc = config["historyScale"]
    logit = (-3.4 + sc * (1.0 * np.log1p(gifts) - 0.08 * months + 0.05 * years)
             + 0.015 * (age - 55) + 1.0 * event + config["ddBoost"] * dd)
    y = (rng.uniform(size=n) < 1 / (1 + np.exp(-logit))).astype(int)
    X = np.column_stack([years, months, gifts, age, event, dd])
    return X, y


def _fit_scores(Xtr, ytr, Xte, cols):
    idx = [COLS.index(c) for c in cols]
    m = LogisticRegression(max_iter=2000).fit(Xtr[:, idx], ytr)
    return m.predict_proba(Xte[:, idx])[:, 1]


def _curve(y, s):
    fpr, tpr, thr = roc_curve(y, s)
    return [float(v) for v in fpr], [float(v) for v in tpr]


def build(config: dict = CONFIG) -> dict:
    X, y = simulate(config)
    Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.5, random_state=0, stratify=y)
    s = _fit_scores(Xtr, ytr, Xte, COLS)
    n = len(yte)
    pos, neg = s[yte == 1], s[yte == 0]
    nPos, nNeg = len(pos), len(neg)
    auc = float(roc_auc_score(yte, s))
    fpr, tpr = _curve(yte, s)

    # Exact pair share (ties count half) and a Monte Carlo draw of random pairs.
    u = stats.mannwhitneyu(pos, neg, alternative="two-sided").statistic
    pairExact = float(u / (nPos * nNeg))
    rng = np.random.default_rng(config["seed"] + 1)
    ip = rng.integers(0, nPos, config["pairs"])
    ineg = rng.integers(0, nNeg, config["pairs"])
    wins = (pos[ip] > neg[ineg]) + 0.5 * (pos[ip] == neg[ineg])
    pairMC = float(wins.mean())
    # Pairs to show: the first draws, keeping two where the non-giver scored higher so both outcomes appear.
    k = config["showPairs"]
    win = pos[ip] > neg[ineg]
    pick = sorted(list(np.where(win)[0][:k - 2]) + list(np.where(~win)[0][:2]))
    showPairs = [{"giver": float(pos[ip[i]]), "nonGiver": float(neg[ineg[i]]), "win": bool(win[i])} for i in pick]

    # Cut-offs evenly spaced in the share of the list written to (q): write to the top q.
    order = np.sort(s)[::-1]
    grid = []
    for q in np.linspace(0, 1, config["grid"]):
        m = int(round(q * n))
        thr = float(order[m - 1]) if m > 0 else 1.0
        sent = s >= thr if m > 0 else np.zeros(n, bool)
        tp = int(np.sum(sent & (yte == 1)))
        fp = int(np.sum(sent & (yte == 0)))
        grid.append({"q": float(q), "thr": thr, "tp": tp, "fp": fp, "tpr": tp / nPos, "fpr": fp / nNeg})

    t1 = config["t1"]
    sent1 = s >= t1
    tp1, fp1 = int(np.sum(sent1 & (yte == 1))), int(np.sum(sent1 & (yte == 0)))

    # Money: net raised at every possible cut-off (each distinct score), best is the argmax.
    cost, gift = config["cost"], config["gift"]
    idx = np.argsort(-s, kind="stable")
    cumTp = np.cumsum(yte[idx] == 1)
    letters = np.arange(1, n + 1)
    net = gift * cumTp - cost * letters
    # Only cut between distinct scores.
    valid = np.append(s[idx][1:] < s[idx][:-1], True)
    best = int(np.argmax(np.where(valid, net, -np.inf)))
    bestThr = float(s[idx][best])
    bestTp, bestLetters = int(cumTp[best]), int(best + 1)
    bestFp = bestLetters - bestTp
    netAll = float(gift * nPos - cost * n)

    edges = np.arange(0, 1 + config["binWidth"] / 2, config["binWidth"])
    hPos, _ = np.histogram(pos, bins=edges)
    hNeg, _ = np.histogram(neg, bins=edges)

    sa = _fit_scores(Xtr, ytr, Xte, config["colsA"])
    sb = _fit_scores(Xtr, ytr, Xte, config["colsB"])
    aucA, aucB = float(roc_auc_score(yte, sa)), float(roc_auc_score(yte, sb))
    fa, ta = _curve(yte, sa)
    fb, tb = _curve(yte, sb)
    g = np.linspace(0, 1, 401)
    diff = np.interp(g, fb, tb) - np.interp(g, fa, ta)
    # First crossing after B's early lead.
    lead = np.where(diff > 0.02)[0]
    after = np.where((g > g[lead[0]]) & (diff < 0))[0]
    cross = float(g[after[0]])
    # At a small mailing (top 5% of the list) how many givers does each reach?
    def reach(sc, q):
        m = int(round(q * n))
        top = np.argsort(-sc, kind="stable")[:m]
        return float(np.mean(yte[top] == 1) * m / nPos)

    # HUD lookups by share written to, with the scene-2 cut-off added exactly so the readout matches the narration.
    q1 = float(np.mean(sent1))
    def table(key, v1):
        pts = sorted([(p["q"], p[key]) for p in grid] + [(q1, v1)])
        return {"x": [a for a, _ in pts], "y": [b for _, b in pts]}

    return {
        "provenance": provenance(),
        "config": config,
        "n": n, "nTrain": len(ytr), "nPos": nPos, "nNeg": nNeg, "rate": nPos / n,
        "auc": auc, "pairExact": pairExact, "pairMC": pairMC, "pairs": config["pairs"], "showPairs": showPairs,
        "roc": {"fpr": fpr, "tpr": tpr},
        "grid": grid,
        "tprTable": table("tpr", tp1 / nPos), "fprTable": table("fpr", fp1 / nNeg),
        "hist": {"edges": [float(e) for e in edges], "pos": [int(c) for c in hPos], "neg": [int(c) for c in hNeg],
                 "posShare": [float(c / nPos) for c in hPos], "negShare": [float(c / nNeg) for c in hNeg]},
        "t1": t1, "tp1": tp1, "fp1": fp1, "tpr1": tp1 / nPos, "fpr1": fp1 / nNeg,
        "q1": q1,
        "cost": cost, "gift": gift,
        "best": {"thr": bestThr, "tp": bestTp, "fp": bestFp, "letters": bestLetters,
                 "shareSent": bestLetters / n, "tpr": bestTp / nPos, "fpr": bestFp / nNeg,
                 "net": float(net[best]), "netAll": netAll},
        "models": {"aucA": aucA, "aucB": aucB, "A": {"fpr": fa, "tpr": ta}, "B": {"fpr": fb, "tpr": tb},
                   "cross": cross, "diffMax": float(diff.max()), "diffMin": float(diff.min()),
                   "reachA5": reach(sa, 0.05), "reachB5": reach(sb, 0.05),
                   "reachA40": reach(sa, 0.4), "reachB40": reach(sb, 0.4)},
    }
