"""Gradients lesson data: a TV channel's advertising revenue as a landscape over two dials.

Run:  python3 compute/run.py gradients
Out:  data/generated/gradients.json

Illustrative: weekly advertising revenue (£K) depends on advert minutes per hour and weekly promo spend (£K) for a
new drama. Slopes are per minute and per £10K, and the map is drawn in those units, so the gradient arrow
crosses the contour lines at right angles. More adverts earn more per viewer but drive viewers away, so revenue has a hilltop; a smaller hill
(few adverts, little promotion) sits to one side. Computed: the partial derivatives and gradient at the current
setting; contour lines (marching squares); a gradient-ascent path to the top; a path from elsewhere that stops on
the smaller hill; and the gradient's direction when promotion is measured in pounds instead of thousands.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {"ads": 8, "promo": 30, "base": 300, "main": {"h": 220, "a": 11.0, "p": 60.0, "sa": 3.0, "sp": 32.0},
          "small": {"h": 110, "a": 5.0, "p": 12.0, "sa": 1.3, "sp": 11.0}, "adsRange": [4, 16], "promoRange": [0, 100],
          "levels": [330, 360, 390, 420, 450, 480, 505], "step": 0.02, "promoUnit": 10, "otherStart": [4.3, 40.0]}


def revenue(a, p, c=CONFIG):
    m, s = c["main"], c["small"]
    bump = lambda b: b["h"] * np.exp(-((a - b["a"]) ** 2 / (2 * b["sa"] ** 2) + (p - b["p"]) ** 2 / (2 * b["sp"] ** 2)))
    return c["base"] + bump(m) + bump(s)


def grad(a, p, c=CONFIG, h=1e-4):
    return np.array([(revenue(a + h, p, c) - revenue(a - h, p, c)) / (2 * h), (revenue(a, p + h, c) - revenue(a, p - h, c)) / (2 * h)])


def grad_u(a, p, c=CONFIG):
    """Gradient with promo measured in units of £10K: (per minute, per £10K)."""
    g = grad(a, p, c)
    return np.array([g[0], g[1] * c["promoUnit"]])


def climb(a, p, c=CONFIG, n=4000):
    """Gradient ascent in (minutes, £10K) units; stops when the gradient is tiny. Returns (minutes, £K)."""
    path = [(a, p)]
    for _ in range(n):
        g = grad_u(a, p, c)
        if np.hypot(*g) < 1e-3:
            break
        a, p = a + c["step"] * g[0], p + c["step"] * g[1] * c["promoUnit"]
        path.append((a, p))
    return np.array(path)


def contours(c=CONFIG, na=97, np_=101):
    A = np.linspace(*c["adsRange"], na)
    P = np.linspace(*c["promoRange"], np_)
    Z = revenue(A[None, :], P[:, None], c)  # rows: promo, cols: ads
    out = {}
    for lev in c["levels"]:
        segs = []
        for i in range(np_ - 1):
            for j in range(na - 1):
                corners = [(A[j], P[i], Z[i, j]), (A[j + 1], P[i], Z[i, j + 1]), (A[j + 1], P[i + 1], Z[i + 1, j + 1]), (A[j], P[i + 1], Z[i + 1, j])]
                pts = []
                for k in range(4):
                    (x1, y1, z1), (x2, y2, z2) = corners[k], corners[(k + 1) % 4]
                    if (z1 - lev) * (z2 - lev) < 0:
                        t = (lev - z1) / (z2 - z1)
                        pts.append((x1 + t * (x2 - x1), y1 + t * (y2 - y1)))
                if len(pts) >= 2:
                    segs.append([round(pts[0][0], 3), round(pts[0][1], 2), round(pts[1][0], 3), round(pts[1][1], 2)])
                if len(pts) == 4:
                    segs.append([round(pts[2][0], 3), round(pts[2][1], 2), round(pts[3][0], 3), round(pts[3][1], 2)])
        out[str(lev)] = segs
    return out


def build(config: dict = CONFIG) -> dict:
    a0, p0 = config["ads"], config["promo"]
    g = grad_u(a0, p0, config)
    path = climb(a0, p0, config)
    top = path[-1]
    other = climb(*config["otherStart"], config)
    # On the map (minutes across, £10K up), the step direction is the gradient in (minutes, £10K) units.
    # Measured in pounds, the promo slope is per £1, so a step moves promo by a negligible amount: flat arrow.
    step_pounds = np.array([g[0], (g[1] / (config["promoUnit"] * 1000)) / (config["promoUnit"] * 1000)])
    angle = lambda v: float(np.degrees(np.arctan2(v[1], v[0])))
    return {
        "config": config,
        "provenance": provenance(),
        "ads": a0, "promo": p0,
        "revenueNow": float(revenue(a0, p0, config)),
        "dAdsExact": float(g[0]), "dPromoExact": float(g[1]),
        "dAds": int(round(float(g[0]))), "dPromo": int(round(float(g[1]))),
        "bestAdsExact": float(top[0]), "bestPromoExact": float(top[1]),
        "bestAds": int(round(top[0])), "bestPromo": int(round(top[1])),
        "revenueTop": float(revenue(*top, config)),
        "gradTop": float(np.hypot(*grad(*top, config))),
        "path": [[round(float(x), 3), round(float(y), 2)] for x, y in path[:: max(1, len(path) // 60)]] + [[round(float(top[0]), 3), round(float(top[1]), 2)]],
        "otherPath": [[round(float(x), 3), round(float(y), 2)] for x, y in other[:: max(1, len(other) // 40)]] + [[round(float(other[-1][0]), 3), round(float(other[-1][1]), 2)]],
        "otherTop": [float(other[-1][0]), float(other[-1][1])],
        "otherRevenue": float(revenue(*other[-1], config)),
        "angleMap": angle(g), "anglePounds": angle(step_pounds),
        "gradLen": float(np.hypot(*g)),
        "contours": contours(config),
        "adsRange": config["adsRange"], "promoRange": config["promoRange"],
    }


if __name__ == "__main__":
    d = build()
    print({k: v for k, v in d.items() if k not in ("config", "provenance", "contours", "path", "otherPath")}, len(d["path"]))
