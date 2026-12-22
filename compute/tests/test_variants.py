"""Language variants (e.g. Russian amounts in roubles) must be the English data exactly rescaled."""
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "compute"))

from edu.topics import gd, leak, linreg, scaling  # noqa: E402


def test_linreg_ru_is_english_times_100():
    en, ru = linreg.build(), linreg.build(**linreg.VARIANTS["ru"])
    assert np.allclose(np.asarray(ru["points"])[:, 1], 100 * np.asarray(en["points"])[:, 1])
    assert np.allclose(np.asarray(ru["points"])[:, 0], np.asarray(en["points"])[:, 0])
    assert np.isclose(ru["fit"]["slope"], 100 * en["fit"]["slope"])
    assert np.isclose(ru["fit"]["r2"], en["fit"]["r2"])


def test_gd_ru_is_english_times_100():
    en, ru = gd.build(), gd.build(**gd.VARIANTS["ru"])
    assert ru["bowl"]["steps"] == en["bowl"]["steps"]
    assert np.isclose(ru["bowl"]["slopeGap"], 100 * en["bowl"]["slopeGap"])
    assert np.allclose(ru["minibatch"]["path"], 100 * np.asarray(en["minibatch"]["path"]))
    assert np.allclose(ru["curve"]["steps"], 100 * np.asarray(en["curve"]["steps"]))


def test_leak_ru_is_english_times_100():
    en, ru = leak.build(), leak.build(**leak.VARIANTS["ru"])
    assert np.array_equal(np.asarray(ru["rows"]["spend"]), 100 * np.asarray(en["rows"]["spend"]))
    assert np.allclose(ru["scaling"]["train"], 100 * np.asarray(en["scaling"]["train"]))
    assert np.isclose(ru["scaling"]["meanAll"], 100 * en["scaling"]["meanAll"])
    assert ru["rows"]["left"].tolist() == en["rows"]["left"].tolist()


def test_scaling_km_is_the_same_cars_in_kilometres():
    en = scaling.build()
    for lang in ("fr", "de", "ru"):
        km = scaling.build(**scaling.VARIANTS[lang])
        X, Y = np.asarray(en["cars"]), np.asarray(km["cars"])
        assert np.array_equal(Y[:, 1], X[:, 1])  # ages unchanged
        assert np.allclose(Y[:, 0], X[:, 0] * scaling.KM, rtol=0, atol=131)  # km; both sides rounded to 100 (50 mi × 1.609 + 50 km)
        assert (km["rawNearest"], km["stdNearest"]) == (en["rawNearest"], en["stdNearest"]) == (km["candA"], km["candB"])
        assert np.allclose(km["z"], en["z"], atol=0.01)  # standardising removes the unit
        assert km["gd"]["scaled"]["steps"] == en["gd"]["scaled"]["steps"]
