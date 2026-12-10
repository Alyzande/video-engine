"""Shared helpers: deterministic JSON export and adjusted Rand index (no sklearn at runtime)."""
from __future__ import annotations

import json
import math
import platform
from pathlib import Path

import numpy as np

SCHEMA_VERSION = 1
ROUND = 6  # decimals kept in exported JSON


def to_jsonable(obj):
    if isinstance(obj, np.ndarray):
        return to_jsonable(obj.tolist())
    if isinstance(obj, (np.floating, float)):
        v = float(obj)
        if math.isinf(v):
            return "Infinity" if v > 0 else "-Infinity"
        return round(v, ROUND) + 0.0  # +0.0 normalises -0.0
    if isinstance(obj, (np.integer,)):
        return int(obj)
    if isinstance(obj, dict):
        return {k: to_jsonable(v) for k, v in obj.items()}
    if isinstance(obj, (list, tuple)):
        return [to_jsonable(v) for v in obj]
    return obj


def write_json(path: Path, payload: dict) -> str:
    text = json.dumps(to_jsonable(payload), indent=1, ensure_ascii=False, sort_keys=False) + "\n"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    return text


def provenance() -> dict:
    return {"schemaVersion": SCHEMA_VERSION, "numpy": np.__version__, "python": platform.python_version()}


def adjusted_rand_index(a, b) -> float:
    a = np.asarray(a)
    b = np.asarray(b)
    _, ai = np.unique(a, return_inverse=True)
    _, bi = np.unique(b, return_inverse=True)
    table = np.zeros((ai.max() + 1, bi.max() + 1), dtype=np.int64)
    np.add.at(table, (ai, bi), 1)
    comb = lambda x: x * (x - 1) / 2  # noqa: E731
    sum_ij = comb(table).sum()
    sum_a = comb(table.sum(axis=1)).sum()
    sum_b = comb(table.sum(axis=0)).sum()
    expected = sum_a * sum_b / comb(len(a))
    max_index = (sum_a + sum_b) / 2
    if max_index == expected:
        return 1.0
    return float((sum_ij - expected) / (max_index - expected))


def nice_domain(values: np.ndarray, pad: float = 0.08, step: float = 1.0) -> list[float]:
    lo, hi = float(values.min()), float(values.max())
    span = hi - lo
    lo, hi = lo - span * pad, hi + span * pad
    return [math.floor(lo / step) * step, math.ceil(hi / step) * step]
