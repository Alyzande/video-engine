"""Language variants (e.g. Russian amounts in roubles) must be the English data exactly rescaled."""
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "compute"))

from edu.topics import gd, linreg  # noqa: E402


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
