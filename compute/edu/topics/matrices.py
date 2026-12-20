"""Matrices as transformations lesson data: a client's fund holdings turned into asset-class exposures.

Run:  python3 compute/run.py matrices
Out:  data/generated/matrices.json

Illustrative: a client holds money in a growth fund and an income fund. Each fund's mix of shares and bonds is a
column of the matrix M (2×2). M times the holdings gives the exposure to shares and bonds. A second matrix S (3×2)
splits shares into UK and overseas; the product S·M goes straight from funds to three exposures. Two simple 2×2
transformations (a stretch and a quarter turn) show that order matters.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {"fundA": 40000, "fundB": 20000, "growth": [0.8, 0.2], "income": [0.3, 0.7], "ukShare": 0.4,
          "stretch": [[2, 0], [0, 1]], "turn": [[0, -1], [1, 0]]}


def build(config: dict = CONFIG) -> dict:
    M = np.array([config["growth"], config["income"]]).T  # columns are the funds
    h = np.array([config["fundA"], config["fundB"]], dtype=float)
    e = M @ h
    uk = config["ukShare"]
    S = np.array([[uk, 0], [1 - uk, 0], [0, 1]])  # shares -> UK, overseas; bonds -> bonds
    C = S @ M
    e3 = C @ h
    A, B = np.array(config["stretch"], float), np.array(config["turn"], float)
    square = np.array([[0, 1, 1, 0], [0, 0, 1, 1]], float)
    return {
        "config": config,
        "provenance": provenance(),
        "fundA": config["fundA"], "fundB": config["fundB"],
        "M": M.tolist(),
        "growthEq": M[0, 0], "growthBd": M[1, 0], "incomeEq": M[0, 1], "incomeBd": M[1, 1],
        "eq": round(float(e[0])), "bd": round(float(e[1])),
        "S": S.tolist(), "C": C.tolist(),
        "uk": round(float(e3[0])), "overseas": round(float(e3[1])), "bonds3": round(float(e3[2])),
        "stretch": A.tolist(), "turn": B.tolist(),
        "stretchThenTurn": (B @ A).tolist(), "turnThenStretch": (A @ B).tolist(),
        "squareST": ((B @ A) @ square).T.tolist(), "squareTS": ((A @ B) @ square).T.tolist(),
    }


if __name__ == "__main__":
    import json
    print(json.dumps({k: v for k, v in build().items() if k not in ("config", "provenance")}))
