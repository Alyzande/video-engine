"""Fine-tuning vs prompting lesson data: a media company's headlines in its house style.

Run:  python3 compute/run.py finetune
Out:  data/generated/finetune.json

Illustrative figures, not an experiment: the share of suggested headlines editors accept with instructions only, with
a handful of examples in the prompt, and after fine-tuning; and the size of each prompt in tokens. Computed: tokens
a month at the stated volume, and the number of training examples needed for fine-tuning set against the examples in
a prompt.
"""
from __future__ import annotations

from edu.common import provenance

CONFIG = {"acceptZero": 0.38, "acceptFew": 0.61, "acceptFine": 0.78,
          "tokensZero": 350, "tokensFew": 1150, "tokensFine": 200, "headlinesPerMonth": 60000,
          "nExamplesPrompt": 5, "nExamplesFine": 4000}


def build(config: dict = CONFIG) -> dict:
    c = config
    per_month = {k: c[f"tokens{k}"] * c["headlinesPerMonth"] for k in ("Zero", "Few", "Fine")}
    return {
        "config": c,
        "provenance": provenance(),
        "illustrative": True,
        "acceptZero": c["acceptZero"], "acceptFew": c["acceptFew"], "acceptFine": c["acceptFine"],
        "tokensZero": c["tokensZero"], "tokensFew": c["tokensFew"], "tokensFine": c["tokensFine"],
        "headlinesPerMonth": c["headlinesPerMonth"],
        "monthTokensZero": per_month["Zero"], "monthTokensFew": per_month["Few"], "monthTokensFine": per_month["Fine"],
        "nExamplesPrompt": c["nExamplesPrompt"], "nExamplesFine": c["nExamplesFine"],
    }
