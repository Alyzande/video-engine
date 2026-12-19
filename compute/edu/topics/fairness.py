"""Bias and fairness lesson data: an applicant-shortlisting model that is accurate overall but unfair by age.

Run:  python3 compute/run.py fairness
Out:  data/generated/fairness.json

Made-up applicants to an apprenticeship training provider's engineering programme. Each has an aptitude test
score, a maths GCSE grade, hands-on experience, years since their GCSEs and years of work history. Whether
someone would finish the programme depends on those, not on age. But the historical label the model learns
from is "offered a place and finished", and past offers favoured school leavers, so older applicants who
would have finished often weren't offered a place. Age is never a model input; years since GCSEs and years
of work history act as proxies for it.

A real scikit-learn logistic regression is trained on past applicants. Accuracy is measured the usual way,
on held-out past applicants. This year's applicants are then scored and the top `shortlistShare` shortlisted;
because these are simulated, we know who would go on to finish, so we can measure by age group the share
shortlisted and, among those who would finish, the share shortlisted. Then the proxies are removed and the
model retrained. Finally, group-specific cut-offs show that equal shortlist rates and equal rates among
finishers can't both hold when groups differ.
"""
from __future__ import annotations

import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler

from edu.common import provenance

CONFIG = {
    "seed": 1,
    "nPast": 6000,
    "nNew": 2000,
    "olderSharePast": 0.2,
    "olderShareNew": 0.4,
    "offerBias": 2.5,
    "finishCut": 0.3,
    "shortlistShare": 0.3,
}
FEATURES = ["aptitude", "maths", "handsOn", "sinceGcse", "yearsWork"]
PROXIES = ["sinceGcse", "yearsWork"]


def applicants(rng, n, olderShare):
    older = rng.random(n) < olderShare
    age = np.where(older, rng.integers(25, 46, n), rng.integers(16, 25, n))
    sinceGcse = np.maximum(0, age - 16 + rng.integers(0, 2, n))
    yearsWork = np.where(older, (age - 18) * rng.uniform(0.4, 1.0, n), np.maximum(0, age - 18) * rng.uniform(0, 0.6, n))
    aptitude = np.clip(rng.normal(60, 12, n), 0, 100)
    maths = np.clip(np.round(rng.normal(6, 1.3, n)), 4, 9)
    handsOn = (rng.random(n) < np.where(older, 0.55, 0.25)).astype(float)
    z = 0.06 * (aptitude - 60) + 0.45 * (maths - 6) + 0.5 * handsOn + 0.04 * np.minimum(yearsWork, 8) + rng.normal(0, 1, n)
    X = np.column_stack([aptitude, maths, handsOn, sinceGcse, yearsWork])
    return X, older, z


def fit(X, y, cols):
    sc = StandardScaler().fit(X[:, cols])
    m = LogisticRegression(max_iter=1000).fit(sc.transform(X[:, cols]), y)
    return lambda Z: m.predict_proba(sc.transform(Z[:, cols]))[:, 1], m


def by_group(score, older, finish, cut):
    pick = score >= cut
    out = {}
    for name, g in [("young", ~older), ("older", older)]:
        out[name] = {"n": int(g.sum()), "rate": float(pick[g].mean()), "tpr": float(pick[g & finish].mean()),
                     "finishRate": float(finish[g].mean())}
    return out


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    Xp, olderP, zP = applicants(rng, config["nPast"], config["olderSharePast"])
    finishP = zP > config["finishCut"]
    # past offers: assessors' judgement (noisy view of potential) with a preference for school leavers
    offered = rng.random(config["nPast"]) < 1 / (1 + np.exp(-(1.2 * zP + 0.2 - config["offerBias"] * olderP)))
    yP = (offered & finishP).astype(int)
    idx = rng.permutation(config["nPast"])
    tr, te = idx[: int(0.75 * len(idx))], idx[int(0.75 * len(idx)):]
    allCols = list(range(len(FEATURES)))
    noProxy = [i for i, f in enumerate(FEATURES) if f not in PROXIES]
    predA, mA = fit(Xp[tr], yP[tr], allCols)
    predB, mB = fit(Xp[tr], yP[tr], noProxy)
    acc = float(((predA(Xp[te]) >= 0.5) == yP[te]).mean())
    accAfter = float(((predB(Xp[te]) >= 0.5) == yP[te]).mean())
    # this year's applicants
    Xn, olderN, zN = applicants(rng, config["nNew"], config["olderShareNew"])
    finishN = zN > config["finishCut"]
    sA, sB = predA(Xn), predB(Xn)
    k = int(round(config["shortlistShare"] * len(Xn)))
    cutA, cutB = np.sort(sA)[-k], np.sort(sB)[-k]
    before = by_group(sA, olderN, finishN, cutA)
    after = by_group(sB, olderN, finishN, cutB)
    gapBefore = before["young"]["tpr"] - before["older"]["tpr"]
    gapAfter = after["young"]["tpr"] - after["older"]["tpr"]
    # how well the proxies recover age (correlation of each with being 25+)
    proxyCorr = {f: float(np.corrcoef(Xn[:, FEATURES.index(f)], olderN)[0, 1]) for f in PROXIES}
    # trade-off with group cut-offs (same total shortlist), on the model as first trained
    def per_group_cut(target, sB=sA):  # target: "rate" or "tpr"; on the model as first trained
        best = None
        for q in np.linspace(0.05, 0.95, 181):
            cy = np.quantile(sB[~olderN], 1 - q)
            # older cut chosen so the total shortlist stays k
            rest = k - int((sB[~olderN] >= cy).sum())
            if rest <= 0 or rest > olderN.sum():
                continue
            co = np.sort(sB[olderN])[-rest]
            pick = np.where(olderN, sB >= co, sB >= cy)
            r = {g: float(pick[m].mean()) for g, m in [("young", ~olderN), ("older", olderN)]}
            t = {g: float(pick[m & finishN].mean()) for g, m in [("young", ~olderN), ("older", olderN)]}
            d = abs(r["young"] - r["older"]) if target == "rate" else abs(t["young"] - t["older"])
            if best is None or d < best[0]:
                best = (d, r, t)
        return {"rate": best[1], "tpr": best[2]}
    eqRate, eqTpr = per_group_cut("rate"), per_group_cut("tpr")
    coefA = dict(zip(FEATURES, mA.coef_[0].tolist()))
    return {
        "acc": acc, "accAfter": accAfter, "nPast": config["nPast"], "nNew": config["nNew"], "shortlist": k,
        "olderSharePast": float(olderP.mean()), "olderShareNew": float(olderN.mean()),
        "offeredOlderFinishers": float(offered[olderP & finishP].mean()),
        "offeredYoungFinishers": float(offered[~olderP & finishP].mean()),
        "before": before, "after": after,
        "rateYoung": before["young"]["rate"], "rateOlder": before["older"]["rate"],
        "tprYoung": before["young"]["tpr"], "tprOlder": before["older"]["tpr"],
        "gapBefore": gapBefore, "gapAfter": gapAfter,
        "gapBeforePts": round(gapBefore * 100), "gapAfterPts": round(gapAfter * 100),
        "proxyCorr": proxyCorr, "coef": coefA,
        "eqRate": eqRate, "eqTpr": eqTpr,
        "config": config, "provenance": provenance(),
    }


if __name__ == "__main__":
    d = build()
    for k in ["acc", "rateYoung", "rateOlder", "tprYoung", "tprOlder", "gapBeforePts", "gapAfterPts", "proxyCorr", "coef",
              "offeredOlderFinishers", "offeredYoungFinishers", "after", "eqRate", "eqTpr"]:
        print(k, d[k])
    print({g: d["before"][g]["finishRate"] for g in ["young", "older"]})
