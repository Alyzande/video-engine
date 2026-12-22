"""The listen-back comparison flags words added or dropped at either end of a clip (a block split in
the wrong place) and markup read aloud, but not numbers written as digits or -ise/-ize spellings."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from check_transcript import problems  # noqa: E402


def test_clean_clip_passes():
    assert problems("It costs £115 and 85% of them.", "It costs one hundred and fifteen pounds and eighty-five percent of them.") == []
    assert problems("It loses which pixels are neighbors, in the center.", "It loses which pixels are neighbours, in the centre.") == []
    assert problems("Follow for more machine learning visualized.", "Follow for more machine learning, visualised.") == []


def test_edges_flagged():
    assert problems("So that raises £3,799.", "That raises three thousand seven hundred and ninety-nine pounds.") == ['added "so"']
    script = "It has a neat meaning. Random guessing scores zero point five."
    assert problems("Here it's 0.85. It has a neat meaning.", script) == ['added "here it"', 'dropped "random guessing score"']


def test_markup_flagged():
    assert 'said "pause"' in problems("Hello long pause world", "Hello world")


def test_russian_numbers_letters_and_squared():
    # declined number words, the letters K and R said "ка"/"эр", and "R squared" written as "r²"
    assert problems("Сумма падает с четырёхсот семи до двухсот сорока девяти.", "Сумма падает с 407 до 249.") == []
    assert problems("Сначала выберите k, число кластеров.", "Сначала выберите ка — число кластеров.") == []
    assert problems("Проверьте r².", "Проверьте эр квадрат.") == []
    assert problems("Вот те же данные.", "Вот те же данные, от одного до шести кластеров.") != []


def test_hyphenated_word_heard_as_one_word_is_fine():
    from check_transcript import problems
    assert problems("Bei Millionen von Zeilen schätzen Modelle den Gradienten aus einem kleinen Zufallsstapel, einem Minibatch.",
                    "Bei Millionen von Zeilen schätzen Modelle den Gradienten aus einem kleinen Zufallsstapel, einem Mini-Batch.") == []


def test_french_plural_heard_as_singular_is_fine():
    from check_transcript import problems
    assert problems("Fraude détectée, vrai positif. Paiement légitime signalé, faux positif.",
                    "Fraude détectée : vrais positifs. Paiements légitimes signalés : faux positifs.") == []


def test_russian_yo_written_as_ye_is_fine():
    from check_transcript import problems
    assert problems("когда вы предсказываете, кто уйдет.", "когда вы предсказываете, кто уйдёт.") == []
