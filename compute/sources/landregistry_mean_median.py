"""Recompute the real England and Wales mean and median house prices used in the mean/median lesson.

Source: HM Land Registry Price Paid Data, yearly files (pp-2024.csv, pp-2025.csv), downloaded 20 December 2026 from
http://prod1.publicdata.landregistry.gov.uk.s3-website-eu-west-1.amazonaws.com/pp-<year>.csv
Contains HM Land Registry data © Crown copyright and database right 2026. Licensed under the Open Government Licence v3.0.

Filter: price paid category A (standard residential sales at full market value), property types D, S, T and F
(detached, semi-detached, terraced, flats), completion date within the year. Late registrations can still be added
to the files, so a later download may differ slightly.

Usage: python3 compute/sources/landregistry_mean_median.py path/to/pp-2025.csv
"""
import csv
import sys

import numpy as np


def summary(path: str, year: str) -> dict:
    prices = []
    with open(path, newline="") as f:
        for r in csv.reader(f):
            if r[14] == "A" and r[4] in ("D", "S", "T", "F") and r[2].startswith(year):
                prices.append(int(r[1]))
    p = np.array(prices, dtype=float)
    return {"n": len(p), "mean": float(p.mean()), "median": float(np.median(p)), "shareBelowMean": float((p < p.mean()).mean())}


if __name__ == "__main__":
    path = sys.argv[1]
    year = path.rsplit("pp-", 1)[1][:4]
    print(summary(path, year))
