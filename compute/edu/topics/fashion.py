"""Fashion retail lesson data: how many of each new item to send to each store.

Run:  python3 compute/run.py fashion
Out:  data/generated/fashion.json

Simulated: a clothing chain's stores (size, region) and four past seasons of items (category, price, colour,
fabric weight), each selling for twelve weeks. Daily demand in a store depends on the item's features, the store's
size, the store's taste for that category and region's taste for colour, plus an item "hit factor" that nobody can
see in advance. Stock was sent by a rough rule, so many store-items sold out: sales stop, demand doesn't.

Real calculations:
- how much raw sales under-count demand;
- correcting sold-out store-items: sales ÷ the share of the season's demand that falls before the sell-out day;
- a simple rule (each store sells as much as last season's most similar item did there) against a gradient-boosted
  model on item and store features, both tested on the most recent season;
- the amount to send: the forecast scaled to the quantile where a lost sale's margin balances a marked-down
  leftover's loss, the multiplier taken from the season before; total cost against sending the forecast itself;
- holding back part of the stock and sending it after two weeks to the stores selling fastest;
- forecast error for single stores against whole regions.
"""
from __future__ import annotations

import numpy as np
from sklearn.ensemble import HistGradientBoostingRegressor

from edu.common import provenance

CONFIG = {"seed": 3, "nStores": 60, "nRegions": 6, "itemsPerSeason": 120, "seasons": 4, "days": 84,
          "cats": ["coats", "knitwear", "dresses", "tops"], "catBase": [2.4, 2.8, 2.6, 3.1],
          "catPrice": [120, 55, 60, 28], "hitSd": 0.35, "affinitySd": 0.3, "colourSd": 0.25,
          "price": 85, "lostMargin": 50, "markdownCost": 15, "holdBack": 0.3, "earlyDays": 14,
          "pastAllocNoise": 0.45, "pastAllocUplift": 1.4, "localSd": 0.4}


def season_profile(days):
    d = np.arange(days)
    curve = np.exp(-((d - 20) / 30.0) ** 2) + 0.25          # builds, peaks around week three, tails off
    week = np.where(d % 7 >= 5, 1.5, 1.0)                    # busier weekends
    p = curve * week
    return p / p.sum()


def make_world(c, rng):
    S, R = c["nStores"], c["nRegions"]
    stores = {"region": rng.integers(0, R, S), "size": np.exp(rng.normal(0, 0.45, S)),
              "affinity": rng.normal(0, c["affinitySd"], (S, len(c["cats"])))}
    colour_taste = rng.normal(0, c["colourSd"], (R, 3))
    return stores, colour_taste


def make_items(c, rng, n):
    cat = rng.integers(0, len(c["cats"]), n)
    price = np.array(c["catPrice"])[cat] * np.exp(rng.normal(0, 0.25, n))
    colour = rng.choice(3, n, p=[0.5, 0.3, 0.2])               # neutral, colour, print
    weight = rng.random(n)                                     # fabric weight, 0 light to 1 heavy
    hit = rng.normal(0, c["hitSd"], n)
    return {"cat": cat, "price": price, "colour": colour, "weight": weight, "hit": hit}


def mean_demand(c, stores, colour_taste, it):
    """Expected season demand, item × store (what a perfect forecaster would know, hit factor included)."""
    cat, price, colour, weight = it["cat"], it["price"], it["colour"], it["weight"]
    base = np.array(c["catBase"])[cat] - 1.2 * np.log(price / np.array(c["catPrice"])[cat]) + 0.3 * weight * (cat == 0)
    lam = (base[:, None] + it["hit"][:, None] + np.log(stores["size"])[None, :]
           + stores["affinity"][:, cat].T + colour_taste[stores["region"]][:, colour].T)
    return np.exp(lam)


def run_season(daily_demand, stock):
    """Sales each day with stock that runs out. daily_demand: (..., days); stock: (...)."""
    cum = np.cumsum(daily_demand, -1)
    sold_cum = np.minimum(cum, stock[..., None])
    sales = np.diff(np.concatenate([np.zeros(sold_cum.shape[:-1] + (1,)), sold_cum], -1), axis=-1)
    out_day = np.where(cum[..., -1] > stock, np.argmax(cum >= stock[..., None], -1), -1)
    return sales, out_day


def corrected(sales_total, out_day, prof_cum):
    """Estimated season demand: sold-out store-items scaled up by the share of demand before the sell-out day."""
    share = np.where(out_day >= 0, prof_cum[np.maximum(out_day, 0)], 1.0)
    return sales_total / np.maximum(share, 0.05)


def feats(c, stores, it, cat_share):
    n, S = len(it["cat"]), len(stores["size"])
    I = np.repeat(np.arange(n), S)
    J = np.tile(np.arange(S), n)
    return np.c_[it["cat"][I], np.log(it["price"][I]), it["colour"][I], it["weight"][I],
                 np.log(stores["size"][J]), stores["region"][J], cat_share[J, it["cat"][I]]]


def build(config: dict = CONFIG) -> dict:
    c = config
    rng = np.random.default_rng(c["seed"])
    stores, colour_taste = make_world(c, rng)
    D, S = c["days"], c["nStores"]
    prof = season_profile(D)
    prof_cum = np.cumsum(prof)
    seasons = []
    for s in range(c["seasons"]):
        it = make_items(c, rng, c["itemsPerSeason"])
        mu = mean_demand(c, stores, colour_taste, it) * np.exp(rng.normal(0, c["localSd"], (len(it["cat"]), S)))
        demand = rng.poisson(mu[..., None] * prof[None, None, :]).astype(float)
        # the old rule: plan by category and store size, with plenty of guesswork
        plan = np.exp(np.array(c["catBase"])[it["cat"]])[:, None] * stores["size"][None, :]
        stock = np.round(plan * np.exp(rng.normal(0, c["pastAllocNoise"], plan.shape)) * c["pastAllocUplift"])
        sales, out_day = run_season(demand, stock)
        seasons.append({"items": it, "mu": mu, "demand": demand, "stock": stock, "sales": sales, "out": out_day,
                        "est": corrected(sales.sum(-1), out_day, prof_cum)})

    past = seasons[:-1]
    tot_d = sum(x["demand"].sum() for x in past)
    tot_s = sum(x["sales"].sum() for x in past)
    tot_e = sum(x["est"].sum() for x in past)
    sold_out_share = float(np.mean(np.concatenate([(x["out"] >= 0).ravel() for x in past])))

    # store's taste for each category, from the first season's (corrected) sales
    s0 = seasons[0]
    cat_share = np.zeros((S, len(c["cats"])))
    for k in range(len(c["cats"])):
        cat_share[:, k] = s0["est"][s0["items"]["cat"] == k].sum(0)
    cat_share = cat_share / cat_share.sum(1, keepdims=True)

    def fit(train):
        X = np.vstack([feats(c, stores, x["items"], cat_share) for x in train])
        y = np.concatenate([x["est"].ravel() for x in train])
        return HistGradientBoostingRegressor(loss="poisson", max_iter=300, learning_rate=0.05, max_depth=4,
                                             min_samples_leaf=40, categorical_features=[0, 2, 5],
                                             random_state=0).fit(X, y)

    def predict(model, x):
        return model.predict(feats(c, stores, x["items"], cat_share)).reshape(len(x["items"]["cat"]), S)

    test, prev = seasons[-1], seasons[-2]
    actual = test["demand"].sum(-1)

    # simple rule: most similar item last season (same category and colour, nearest price and weight)
    pi, ti = prev["items"], test["items"]
    base_pred = np.zeros_like(actual)
    for i in range(len(ti["cat"])):
        same = np.where((pi["cat"] == ti["cat"][i]) & (pi["colour"] == ti["colour"][i]))[0]
        if not len(same):
            same = np.where(pi["cat"] == ti["cat"][i])[0]
        dist = np.abs(np.log(pi["price"][same] / ti["price"][i])) + 0.3 * np.abs(pi["weight"][same] - ti["weight"][i])
        base_pred[i] = prev["est"][same[np.argmin(dist)]]
    model = fit(seasons[1:-1])
    pred = predict(model, test)
    mae_base = float(np.abs(base_pred - actual).mean())
    mae_model = float(np.abs(pred - actual).mean())
    raw_model = HistGradientBoostingRegressor(loss="poisson", max_iter=300, learning_rate=0.05, max_depth=4,
                                              min_samples_leaf=40, categorical_features=[0, 2, 5], random_state=0).fit(
        np.vstack([feats(c, stores, x["items"], cat_share) for x in seasons[1:-1]]),
        np.concatenate([x["sales"].sum(-1).ravel() for x in seasons[1:-1]]))
    raw_pred = raw_model.predict(feats(c, stores, ti, cat_share)).reshape(actual.shape)
    raw_bias = float(raw_pred.sum() / actual.sum() - 1)

    # how much to send: the quantile multiplier from the season before (model trained on the one before that)
    crit = c["lostMargin"] / (c["lostMargin"] + c["markdownCost"])
    m_prev = fit([seasons[1]])
    p_prev = predict(m_prev, prev)
    # residual spread on the season before, in units of the forecast (sold-out store-items use corrected demand)
    ratio = prev["est"].ravel() / np.maximum(p_prev.ravel(), 1e-6)
    mult = float(np.quantile(ratio, crit))

    def cost(sent, dem):
        return float((c["lostMargin"] * np.maximum(dem - sent, 0) + c["markdownCost"] * np.maximum(sent - dem, 0)).sum())

    send_avg = np.round(pred)
    send_q = np.round(pred * mult)
    cost_avg, cost_q = cost(send_avg, actual), cost(send_q, actual)
    covered = float(np.mean(actual <= send_q))

    # hold back part of the stock; after two weeks send it where it's selling fastest
    E = c["earlyDays"]
    dem = test["demand"]
    sales_full, _ = run_season(dem, send_q)
    left_full = float(send_q.sum() - sales_full.sum())
    lost_full = float(dem.sum() - sales_full.sum())
    first = np.floor(send_q * (1 - c["holdBack"]))
    held = send_q.sum(1) - first.sum(1)
    s_early, _ = run_season(dem[..., :E], first)
    se = s_early.sum(-1)
    m14 = pred * prof_cum[E - 1]
    f_item = se.sum(1) / np.maximum(m14.sum(1), 1e-6)
    rest = pred * (1 - prof_cum[E - 1])
    r = rest * (se + f_item[:, None] * m14) / np.maximum(2 * m14, 1e-6)
    need = np.maximum(np.round(r * mult) - (first - se), 0)
    extra = np.zeros_like(first)
    for i in range(len(held)):
        if need[i].sum() > 0:
            share = need[i] / need[i].sum()
            want = np.minimum(share * held[i], need[i])
            base = np.floor(want)
            left = int(min(held[i], need[i].sum()) - base.sum())
            if left > 0:
                base[np.argsort(-(want - base))[:left]] += 1
            extra[i] = base
    stock2 = first - se + extra
    s_late, _ = run_season(dem[..., E:], stock2)
    sold_hb = se.sum() + s_late.sum()
    left_hb = float(send_q.sum() - sold_hb)   # includes anything left in the warehouse
    lost_hb = float(dem.sum() - sold_hb)

    # single stores against whole regions
    def wape(p, a):
        return float(np.abs(p - a).sum() / a.sum())
    reg = stores["region"]
    cat = ti["cat"]
    p_reg = np.array([[pred[cat == k][:, reg == g].sum() for g in range(c["nRegions"])] for k in range(len(c["cats"]))])
    a_reg = np.array([[actual[cat == k][:, reg == g].sum() for g in range(c["nRegions"])] for k in range(len(c["cats"]))])

    # an example for scene 2: a store-item that sold out early in a past season
    s1 = seasons[1]
    cand = np.argwhere((s1["out"] >= 17) & (s1["out"] <= 31) & (s1["out"] % 7 == 3) & (s1["stock"] >= 30))  # day 0 is a Monday
    ei, ej = cand[0]
    ex_days = 35
    example = {"sales": s1["sales"][ei, ej, :ex_days], "demand": s1["demand"][ei, ej, :ex_days],
               "expected": s1["mu"][ei, ej] * prof[:ex_days],
               "outDay": int(s1["out"][ei, ej]), "stock": int(s1["stock"][ei, ej])}

    # scene 3: a new item and its most similar past items (same category and colour)
    coats = np.where(ti["cat"] == 0)[0]
    k0 = int(coats[np.argmin(np.abs(pred[coats].sum(1) - np.median(pred[coats].sum(1))))])
    same = np.where((pi["cat"] == ti["cat"][k0]) & (pi["colour"] == ti["colour"][k0]))[0]
    dist = np.abs(np.log(pi["price"][same] / ti["price"][k0])) + 0.3 * np.abs(pi["weight"][same] - ti["weight"][k0])
    near = same[np.argsort(dist)[:3]]
    similar = {"cat": int(ti["cat"][k0]), "price": float(np.round(ti["price"][k0])), "colour": int(ti["colour"][k0]), "weight": float(ti["weight"][k0]),
               "pastPrices": np.round(pi["price"][near]), "pastUnits": np.round(prev["est"][near].sum(1), -1)}

    # scene 5: one store-item's forecast as a range
    fi = k0
    fj = int(np.abs(pred[k0] - 20).argmin())
    qs = np.arange(0.05, 0.96, 0.05)
    range_ex = {"forecast": float(pred[fi, fj]), "send": float(send_q[fi, fj]),
                "quantiles": np.round(pred[fi, fj] * np.quantile(ratio, qs), 2), "levels": np.round(qs, 2)}

    return {
        "config": c,
        "provenance": provenance(),
        "nStores": c["nStores"],
        "nItems": c["itemsPerSeason"],
        "soldOutShare": sold_out_share,
        "underCount": float(1 - tot_s / tot_d),
        "correctedGap": float(tot_e / tot_d - 1),
        "rawModelBias": raw_bias,
        "maeBase": float(np.round(mae_base, 1)), "maeModel": float(np.round(mae_model, 1)),
        "maeBaseExact": mae_base, "maeModelExact": mae_model,
        "lostMargin": c["lostMargin"], "markdownCost": c["markdownCost"],
        "critRatio": crit, "multiplier": mult, "serviceLevel": covered,
        "costAvg": cost_avg, "costQuantile": cost_q, "saving": float(1 - cost_q / cost_avg),
        "holdBack": c["holdBack"],
        "leftFull": left_full, "leftHold": left_hb, "leftoverCut": float(1 - left_hb / left_full),
        "lostFull": lost_full, "lostHold": lost_hb, "lostCut": float(1 - lost_hb / lost_full),
        "storeErr": wape(pred, actual), "regionErr": wape(p_reg, a_reg),
        "example": example, "similar": similar, "rangeExample": range_ex,
        "testErrors": {"base": np.round(np.abs(base_pred - actual).mean(1), 2), "model": np.round(np.abs(pred - actual).mean(1), 2)},
    }


if __name__ == "__main__":
    d = build()
    for kk, vv in d.items():
        if kk not in ("config", "testErrors"):
            print(kk, vv)
