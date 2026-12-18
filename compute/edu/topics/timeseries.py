"""Time series forecasting lesson data.

Run:  python3 compute/run.py timeseries
Out:  data/generated/timeseries.json

Simulated city bike hire: daily hires over three years (2023-2025). Hires are a slow upward trend
times a yearly wave (busy summers) times a weekly rhythm, adjusted for temperature, rain and bank
holidays, with noise. One week of heavy snow (February 2025) cuts hires sharply; nothing in the
features predicts it.

The test period is the last `testDays` days. Errors are mean absolute errors in hires a day.
- Baselines: "same as yesterday" and "same day last week".
- Model: linear regression on the logarithm of hires, with features from the date (a time index for
  the trend, yearly sine and cosine waves, day of week, bank holiday), the weather (temperature, rain)
  and hires a week earlier. The weather is taken as known (a perfect forecast), which the post states.
- Walk forward: monthly cut-offs through 2025; train on everything before, forecast the next month.
- Fan: forecasting h days ahead (1 to `maxH`), using hires from k weeks earlier (k = ceil(h/7)) and a
  weather forecast whose error grows with h. Trained on 2023-2024, errors over 2025 (snow week
  excluded); the band is the 10th-90th percentile of the errors, as a share of the forecast.
- Decomposition: classical: a centred 365-day moving average (trend), the mean ratio to trend by
  week of year (yearly wave), the mean ratio by day of week (weekly rhythm).
"""
from __future__ import annotations

import datetime as dt

import numpy as np
from sklearn.linear_model import Ridge

from edu.common import provenance

CONFIG = {
    "seed": 0,
    "start": "2023-01-01",
    "days": 1096,
    "base": 4000,
    "growth": 0.12,  # per year
    "summer": 0.38,  # amplitude of the yearly wave
    "weekly": [1.08, 1.10, 1.10, 1.09, 1.05, 0.82, 0.76],  # Mon..Sun
    "rainCut": 0.28,
    "holidayCut": 0.18,
    "noise": 0.07,
    "snowStart": "2025-02-03",
    "snowDays": 7,
    "snowCut": 0.72,
    "testDays": 91,
    "maxH": 28,
}

# England and Wales bank holidays, 2023-2025
HOLIDAYS = ["2023-01-02", "2023-04-07", "2023-04-10", "2023-05-01", "2023-05-08", "2023-05-29", "2023-08-28", "2023-12-25", "2023-12-26",
            "2024-01-01", "2024-03-29", "2024-04-01", "2024-05-06", "2024-05-27", "2024-08-26", "2024-12-25", "2024-12-26",
            "2025-01-01", "2025-04-18", "2025-04-21", "2025-05-05", "2025-05-26", "2025-08-25", "2025-12-25", "2025-12-26"]


def simulate(config: dict = CONFIG):
    r = np.random.default_rng(config["seed"])
    n = config["days"]
    start = dt.date.fromisoformat(config["start"])
    dates = [start + dt.timedelta(days=i) for i in range(n)]
    doy = np.array([d.timetuple().tm_yday for d in dates])
    dow = np.array([d.weekday() for d in dates])
    hol = np.array([d.isoformat() in HOLIDAYS for d in dates]).astype(int)
    season = np.cos(2 * np.pi * (doy - 196) / 365.25)  # peaks mid-July
    temp = 11 + 7 * season
    e = 0.0
    for i in range(n):
        e = 0.7 * e + r.normal(0, 1.8)
        temp[i] += e
    rain_p = 0.38 - 0.12 * season
    rain = (r.uniform(size=n) < rain_p).astype(int)
    t = np.arange(n) / 365.25
    trend = config["base"] * (1 + config["growth"]) ** t
    yearly = 1 + config["summer"] * season
    weekly = np.take(config["weekly"], dow)
    weather = (1 + 0.012 * (temp - 11)) * (1 - config["rainCut"] * rain)
    holiday = 1 - config["holidayCut"] * hol
    y = trend * yearly * weekly * weather * holiday * np.exp(r.normal(0, config["noise"], n))
    snow = np.zeros(n, int)
    s0 = (dt.date.fromisoformat(config["snowStart"]) - start).days
    snow[s0 : s0 + config["snowDays"]] = 1
    y = y * (1 - config["snowCut"] * snow)
    return dates, np.round(y).astype(int), {"doy": doy, "dow": dow, "hol": hol, "temp": temp, "rain": rain, "snow": snow}


def features(y, f, lag=7, temp=None, rain=None):
    temp = f["temp"] if temp is None else temp
    rain = f["rain"] if rain is None else rain
    n = len(y)
    w = 2 * np.pi * f["doy"] / 365.25
    lagged = np.log(np.r_[np.full(lag, np.nan), y[:-lag]].astype(float))
    dows = [(f["dow"] == k).astype(float) for k in range(6)]
    return np.c_[(np.arange(n) / 365.25, np.sin(w), np.cos(w), np.sin(2 * w), np.cos(2 * w), f["hol"], temp, rain, *dows, lagged)]


class LogLinear:
    """Least squares on log hires; predictions back on the original scale."""

    def fit(self, X, y):
        self.m = Ridge(alpha=1e-3).fit(X, np.log(y))
        return self

    def predict(self, X):
        return np.exp(self.m.predict(X))


def model():
    return LogLinear()


def mae(a, b) -> float:
    return float(np.mean(np.abs(np.asarray(a, float) - np.asarray(b, float))))


def decompose(y):
    n = len(y)
    trend = np.full(n, np.nan)
    h = 182
    c = np.cumsum(np.r_[0, y.astype(float)])
    for i in range(h, n - h):
        trend[i] = (c[i + h + 1] - c[i - h]) / (2 * h + 1)
    # extend the trend flat-slope at the ends
    ok = np.flatnonzero(~np.isnan(trend))
    slope = (trend[ok[-1]] - trend[ok[0]]) / (ok[-1] - ok[0])
    trend[: ok[0]] = trend[ok[0]] - slope * (ok[0] - np.arange(ok[0]))
    trend[ok[-1] + 1 :] = trend[ok[-1]] + slope * (np.arange(ok[-1] + 1, n) - ok[-1])
    return trend


def build(config: dict = CONFIG) -> dict:
    dates, y, f = simulate(config)
    n = len(y)
    T = config["testDays"]
    te = np.arange(n - T, n)
    tr = np.arange(7, n - T)

    naive = y[te - 1]
    seasonal = y[te - 7]
    X = features(y, f)
    m = model().fit(X[tr], y[tr])
    pred = m.predict(X[te])

    # a random choice of test days, for the "don't split at random" picture
    test_r = np.random.default_rng(1).choice(np.arange(7, n), size=T, replace=False)

    # walk forward through 2025, one month at a time
    folds = []
    for month in range(1, 13):
        a = (dt.date(2025, month, 1) - dates[0]).days
        b = (dt.date(2025 + (month == 12), month % 12 + 1, 1) - dates[0]).days
        mf = model().fit(X[7:a], y[7:a])
        folds.append({"month": month, "start": a, "end": b, "mae": round(mae(mf.predict(X[a:b]), y[a:b]))})

    # forecast fan: error spread by horizon, as a share of the forecast
    rw = np.random.default_rng(2)
    a25 = (dt.date(2025, 1, 1) - dates[0]).days
    ok = np.flatnonzero(f["snow"][a25:] == 0) + a25
    fan = []
    for h in range(1, config["maxH"] + 1):
        k = 7 * int(np.ceil(h / 7))
        temp_f = f["temp"] + rw.normal(0, 0.6 + 0.12 * h, n)
        flip = rw.uniform(size=n) < min(0.05 + 0.012 * h, 0.4)
        rain_f = np.where(flip, 1 - f["rain"], f["rain"])
        mh = model().fit(features(y, f, lag=k)[k:a25], y[k:a25])
        ph = mh.predict(features(y, f, lag=k, temp=temp_f, rain=rain_f)[ok])
        e = (y[ok] - ph) / ph
        fan.append({"h": h, "lo": round(float(np.percentile(e, 10)), 3), "hi": round(float(np.percentile(e, 90)), 3), "mae": round(float(np.mean(np.abs(e))), 3)})

    trend = decompose(y)
    ratio = y / trend
    woy = np.minimum((f["doy"] - 1) // 7, 51)
    yearly = np.array([ratio[(woy == w) & (f["snow"] == 0)].mean() for w in range(52)])
    detr = ratio / yearly[woy]
    weekly = np.array([detr[f["dow"] == d].mean() for d in range(7)])
    noise = ratio / (yearly[woy] * weekly[f["dow"]])

    snow_idx = np.flatnonzero(f["snow"])
    s0, s1 = int(snow_idx[0]), int(snow_idx[-1]) + 1
    feb = next(fo for fo in folds if fo["month"] == 2)
    mf = model().fit(X[7 : feb["start"]], y[7 : feb["start"]])
    snow_pred = mf.predict(X[s0 - 7 : s1 + 7])

    r0 = lambda v: [int(round(float(x))) for x in v]  # noqa: E731
    return {
        "nYears": 3,
        "nDays": n,
        "start": config["start"],
        "dates": [d.isoformat() for d in dates],
        "hires": [int(v) for v in y],
        "testStart": int(n - T),
        "testDays": T,
        "maeNaive": round(mae(naive, y[te])),
        "maeSeasonal": round(mae(seasonal, y[te])),
        "maeModel": round(mae(pred, y[te])),
        "meanTest": round(float(y[te].mean())),
        "test": {"actual": [int(v) for v in y[te]], "naive": [int(v) for v in naive], "seasonal": [int(v) for v in seasonal], "model": r0(pred)},
        "randomTest": sorted(int(i) for i in test_r),
        "folds": folds,
        "snowFold": 2,
        "snow": {"start": s0, "end": s1, "from": s0 - 7, "actual": [int(v) for v in y[s0 - 7 : s1 + 7]], "pred": r0(snow_pred)},
        "fan": fan,
        "decomp": {"trend": r0(trend), "yearly": [round(float(v), 3) for v in yearly], "weekly": [round(float(v), 3) for v in weekly],
                   "noise": [round(float(v), 3) for v in noise]},
        "growthPct": round(config["growth"] * 100),
        "featureRows": [{"date": dates[i].isoformat(), "dow": int(f["dow"][i]), "month": dates[i].month, "hol": int(f["hol"][i]),
                         "temp": round(float(f["temp"][i]), 1), "rain": int(f["rain"][i]), "lag7": int(y[i - 7]), "hires": int(y[i])}
                        for i in (n - T, n - T + 1, n - T + 2)],
        "config": config,
        "provenance": provenance(),
    }
