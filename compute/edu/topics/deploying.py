"""Deploying models lesson data: an investment platform's risk model, batch and real-time.

Run:  python3 compute/run.py deploying
Out:  data/generated/deploying.json

Simulated:
- Overnight batch: every customer scored in chunks; each chunk's run time is drawn at random. The run time is the
  sum. Customers' risk scores (0 to 1) are drawn from a beta distribution; those above a threshold are flagged.
- Real-time: response times for live requests, built from parts: the network round trip, a feature lookup, the
  model itself, and an occasional slow path (a cold cache). With heavy features computed live (a year of trading
  history fetched and summarised on each request) the lookup is replaced by a much slower query.

Real calculations: the overnight run time, the number flagged, the mean, median, 95th and 99th percentiles of the
response times, the share over the time budget (answered by a fallback rule), and the same for the live-heavy
design.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {"seed": 5, "nCustomers": 420000, "chunk": 10000, "chunkSec": [26, 4], "riskBeta": [2, 9], "flagAt": 0.5,
          "budget": 200, "nRequests": 20000,
          "networkMs": [22, 0.35], "lookupMs": [6, 0.4], "modelMs": [9, 2], "slowShare": 0.03, "slowMs": [3, 30],
          "heavyMs": [150, 0.35], "binMs": 10, "maxMs": 400}


def lognormal(rng, median, sigma, n):
    return np.exp(rng.normal(np.log(median), sigma, n))


def latencies(config, rng, heavy=False):
    n = config["nRequests"]
    net = lognormal(rng, *config["networkMs"], n)
    look = lognormal(rng, *(config["heavyMs"] if heavy else config["lookupMs"]), n)
    model = np.maximum(2, rng.normal(*config["modelMs"], n))
    slow = (rng.random(n) < config["slowShare"]) * rng.gamma(*config["slowMs"], n)
    return net, look, model, net + look + model + slow


def summary(t, budget):
    return {"mean": float(t.mean()), "median": float(np.median(t)), "p95": float(np.quantile(t, 0.95)),
            "p99": float(np.quantile(t, 0.99)), "max": float(t.max()), "overBudget": float(np.mean(t > budget))}


def build(config: dict = CONFIG) -> dict:
    c = config
    rng = np.random.default_rng(c["seed"])
    n_chunks = int(np.ceil(c["nCustomers"] / c["chunk"]))
    chunk_sec = np.maximum(5, rng.normal(*c["chunkSec"], n_chunks))
    risk = rng.beta(*c["riskBeta"], c["nCustomers"])
    flagged = int(np.sum(risk > c["flagAt"]))
    top = np.sort(risk)[::-1][:5]

    net, look, model, t = latencies(c, rng)
    _, look_h, _, t_heavy = latencies(c, rng, heavy=True)
    bins = np.arange(0, c["maxMs"] + c["binMs"], c["binMs"])
    return {
        "config": c,
        "provenance": provenance(),
        "nCustomers": c["nCustomers"],
        "nChunks": n_chunks,
        "chunkCum": np.round(np.cumsum(chunk_sec) / 60, 3),
        "batchMins": float(np.round(chunk_sec.sum() / 60)),
        "batchSecExact": float(chunk_sec.sum()),
        "nFlagged": flagged,
        "topRisk": np.round(top, 3),
        "budget": c["budget"],
        "parts": {"network": float(np.median(net)), "lookup": float(np.median(look)), "model": float(np.median(model))},
        "lat": summary(t, c["budget"]),
        "p95": float(np.round(np.quantile(t, 0.95))),
        "hist": np.histogram(np.clip(t, 0, c["maxMs"] - 1e-9), bins=bins)[0],
        "heavy": summary(t_heavy, c["budget"]),
        "heavyLookup": float(np.median(look_h)),
        "heavyHist": np.histogram(np.clip(t_heavy, 0, c["maxMs"] - 1e-9), bins=bins)[0],
    }


if __name__ == "__main__":
    d = build()
    print({k: v for k, v in d.items() if k not in ("config", "chunkCum", "hist", "heavyHist")})
