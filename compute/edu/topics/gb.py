"""Gradient boosting lesson data.

Run:  python3 compute/run.py gb
Out:  data/generated/gb.json

Simulated household: daily electricity use (kWh) against the day's average outside temperature (°C).
Use is high on cold days (heaters, lights), lowest in mild weather and rises a little on hot days
(fans), with noise. Gradient boosting for squared error, fitted by scikit-learn
(GradientBoostingRegressor, small trees, fixed random_state); every stage is read back from the
fitted model:

- stage 0 is the average; each stage adds learning_rate × a small tree fitted to the current errors;
- prediction curves and the newest tree's correction on a temperature grid, for the first rounds;
- mean absolute error on the training days and on separate validation days after every round;
  early stopping picks the round with the lowest validation error.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20261218,
    "nTrain": 80, "nVal": 400,
    "temp": [-4.0, 30.0],
    "use": {"base": 8.0, "cold": 0.42, "coldBelow": 15.0, "hot": 0.30, "hotAbove": 21.0, "noise": 1.3},
    "learningRate": 0.1, "maxDepth": 2, "nRounds": 300,
    "showRounds": 12,  # rounds animated one by one
    "grid": 69,
    "domain": {"x": [-5.0, 31.0], "y": [0.0, 26.0]},
}


def truth(t, c):
    u = c["use"]
    return u["base"] + u["cold"] * np.maximum(0, u["coldBelow"] - t) + u["hot"] * np.maximum(0, t - u["hotAbove"])


def make(rng, n, c):
    t = np.round(rng.uniform(*c["temp"], n), 1)
    y = np.round(truth(t, c) + rng.normal(0, c["use"]["noise"], n), 2)
    return t, y


def build(config: dict = CONFIG) -> dict:
    from sklearn.ensemble import GradientBoostingRegressor

    rng = np.random.default_rng(config["seed"])
    t, y = make(rng, config["nTrain"], config)
    tv, yv = make(rng, config["nVal"], config)
    X, Xv = t[:, None], tv[:, None]

    gb = GradientBoostingRegressor(n_estimators=config["nRounds"], learning_rate=config["learningRate"], max_depth=config["maxDepth"],
                                   random_state=0).fit(X, y)
    grid = np.linspace(config["domain"]["x"][0], config["domain"]["x"][1], config["grid"])
    G = grid[:, None]
    mean = float(y.mean())

    def mae(pred, target):
        return float(np.abs(pred - target).mean())

    stagesTrain = [np.full_like(y, mean)] + list(gb.staged_predict(X))
    stagesVal = [np.full_like(yv, mean)] + list(gb.staged_predict(Xv))
    stagesGrid = [np.full_like(grid, mean)] + list(gb.staged_predict(G))
    trainErr = [mae(p, y) for p in stagesTrain]
    valErr = [mae(p, yv) for p in stagesVal]
    best = int(np.argmin(valErr))

    S = config["showRounds"]
    # For each shown round m (1..S): the residuals it was fitted to, and its raw tree output on the grid.
    rounds = []
    for m in range(1, S + 1):
        tree = gb.estimators_[m - 1, 0]
        rounds.append({
            "residuals": y - stagesTrain[m - 1],
            "tree": tree.predict(G),  # the tree's answer, before scaling by the learning rate
            "curve": stagesGrid[m],
        })
    return {
        "provenance": provenance(),
        "config": config,
        "n": len(y), "points": np.column_stack([t, y]), "valPoints": np.column_stack([tv, yv]),
        "truth": np.column_stack([grid, truth(grid, config)]),
        "mean": mean, "grid": grid,
        "curves": [np.column_stack([grid, stagesGrid[m]]) for m in range(S + 1)],
        "residuals0": y - mean,
        "rounds": rounds,
        "residualsByStage": [y - stagesTrain[m] for m in range(S + 1)],
        "learningRate": config["learningRate"],
        "trainErr": trainErr, "valErr": valErr,
        "errStart": trainErr[0], "bestRounds": best, "errEnd": trainErr[best], "valBest": valErr[best],
        "valEnd": valErr[-1], "trainEndAll": trainErr[-1],
        "bestCurve": np.column_stack([grid, stagesGrid[best]]),
        "errCurveTrain": [[m, e] for m, e in enumerate(trainErr)],
        "errCurveVal": [[m, e] for m, e in enumerate(valErr)],
        "stageIndex": list(range(S + 1)), "trainErrShown": trainErr[: S + 1],
        # Error chart: dense early on, then every 20th round, plus the best round.
        "errPlotTrain": [[m, trainErr[m]] for m in sorted({0, 1, 2, 3, 5, 10, 15, best} | set(range(20, config["nRounds"] + 1, 20)))],
        "errPlotVal": [[m, valErr[m]] for m in sorted({0, 1, 2, 3, 5, 10, 15, best} | set(range(20, config["nRounds"] + 1, 20)))],
    }
