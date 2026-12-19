"""How LLMs generate text: lesson data from a tiny next-word model trained here.

Run:  python3 compute/run.py generate
Out:  data/generated/generate.json

A made-up corpus of garden centre plant-care chats ("how often should i water a cactus ? water it ...
. <end>"), with questions about watering, light and feeding for 14 plants. Tokens are whole words and
punctuation, plus an end token. The model is a small neural network (one hidden layer of 64 units)
that reads the last `window` tokens and gives a probability for every token in the vocabulary. In
training, plant names are sometimes replaced by an unknown token, so it can respond to plants it has
never seen (word dropout).

Generation: compute the probabilities, pick a token, append it, repeat until the end token.
- Greedy: always the most likely token.
- Temperature T: probabilities proportional to p^(1/T) (logits divided by T), then sample.
- Top-p: keep the most likely tokens whose probabilities add up to at least `topP`, renormalise, sample.
A sample "wanders" if it is not a watering answer found anywhere in the training conversations (for any plant).
"""
from __future__ import annotations

import numpy as np
from sklearn.neural_network import MLPClassifier

from edu.common import provenance

CONFIG = {
    "seed": 0,
    "dialogues": 4000,
    "window": 8,
    "hidden": 64,
    "alpha": 0.003,
    "epochs": 25,
    "dropout": 0.08,
    "temps": [0.3, 1.0, 1.8],
    "topP": 0.9,
    "nSamples": 50,
    "prompt": "how often should i water a cactus ?",
    "unseen": "how often should i water a lithops ?",
}

# plant: (how often it is asked about, [(watering answer, weight)])
WATER = {
    "cactus": (6, [("every three weeks in summer and once a month in winter", 5), ("only when the soil is completely dry", 3), ("once a month in winter", 2)]),
    "succulent": (5, [("every two weeks in summer and once a month in winter", 5), ("only when the soil is completely dry", 4)]),
    "aloe": (3, [("every three weeks , and less in winter", 4), ("only when the soil is dry", 3)]),
    "basil": (8, [("every day in summer , in the morning", 5), ("daily , and never let it dry out", 3)]),
    "tomato": (8, [("every day in hot weather", 5), ("daily , at the base of the plant", 4)]),
    "mint": (5, [("every day in summer", 5), ("daily if it is in a pot", 3)]),
    "lettuce": (5, [("every day , in the morning", 5), ("daily in dry weather", 3)]),
    "seedling": (6, [("every day , with a fine spray", 5), ("daily , but gently", 3)]),
    "fern": (5, [("every two days , and keep the soil moist", 5), ("twice a week in winter", 3)]),
    "orchid": (5, [("once a week , and let it drain", 6), ("every week in summer", 3)]),
    "rose": (5, [("twice a week in dry weather", 5), ("every week , at the base of the plant", 3)]),
    "lavender": (4, [("once a week until it is established", 5), ("only when the soil is dry", 3)]),
    "snake plant": (3, [("every two to three weeks", 5), ("only when the soil is completely dry", 3)]),
    "peace lily": (4, [("once a week , when the leaves droop", 5), ("every week in summer", 3)]),
}
LIGHT = {"cactus": "a bright sunny window", "succulent": "a bright sunny window", "aloe": "a bright window", "basil": "a warm sunny spot",
         "tomato": "full sun", "mint": "partial shade", "lettuce": "partial shade", "seedling": "a bright windowsill",
         "fern": "shade , away from direct sun", "orchid": "bright , indirect light", "rose": "full sun", "lavender": "full sun",
         "snake plant": "almost any spot", "peace lily": "shade , away from direct sun"}
FEED = ["once a month in summer", "every two weeks in spring and summer", "rarely , in spring"]
SUFFIX = ["", "", "", " , with rainwater", " , in the morning", " , and less in winter", " , but never leave it standing in water"]
END = "<end>"


def _art(p: str) -> str:
    return "an" if p[0] in "aeiou" else "a"


def _join(s: str) -> str:
    return s.replace("snake plant", "snake_plant").replace("peace lily", "peace_lily")


def corpus(r, n: int) -> list[list[str]]:
    names = list(WATER)
    w = np.array([WATER[p][0] for p in names], float)
    docs = []
    for _ in range(n):
        p = names[r.choice(len(names), p=w / w.sum())]
        k = r.random()
        if k < 0.7:
            q = r.choice([f"how often should i water {_art(p)} {p} ?", f"how often do i water my {p} ?", f"how often should i water my {p} ?"])
            ans = [a for a, _ in WATER[p][1]]
            aw = np.array([x for _, x in WATER[p][1]], float)
            a = ans[r.choice(len(ans), p=aw / aw.sum())]
            suf = SUFFIX[r.integers(len(SUFFIX))]
            if "winter" in a and "winter" in suf:
                suf = ""
            text = f"{q} water it {a}{suf} . {END}"
        elif k < 0.85:
            q = r.choice([f"where should i put {_art(p)} {p} ?", f"where does my {p} like to be ?"])
            text = f"{q} put it in {LIGHT[p]} . {END}"
        else:
            text = f"how often should i feed my {p} ? feed it {FEED[r.integers(len(FEED))]} . {END}"
        docs.append(_join(text).split())
    return docs


def valid_water_answers() -> dict[str, set[str]]:
    """Every watering answer the corpus can produce, per plant (tokens joined by spaces, without the end token)."""
    out = {}
    for p, (_, answers) in WATER.items():
        s = set()
        for a, _ in answers:
            for suf in SUFFIX:
                if "winter" in a and "winter" in suf:
                    suf = ""
                s.add(_join(f"water it {a}{suf} ."))
        out[_join(p)] = s
    return out


class TinyLM:
    def __init__(self, config: dict = CONFIG):
        self.config = config
        r = np.random.default_rng(config["seed"])
        self.docs = corpus(r, config["dialogues"])
        self.vocab = sorted({t for d in self.docs for t in d})
        self.ix = {t: i for i, t in enumerate(self.vocab)}
        self.V = len(self.vocab)
        W = config["window"]
        plants = {_join(p) for p in WATER}
        ctxs, ys = [], []
        for d in self.docs:
            toks = ["<pad>"] * W + d
            for i in range(W, len(toks)):
                c = toks[i - W:i]
                if r.random() < config["dropout"]:
                    c = ["<unk>" if t in plants else t for t in c]
                ctxs.append(c)
                ys.append(self.ix[toks[i]])
        self.nExamples = len(ys)
        self.model = MLPClassifier(hidden_layer_sizes=(config["hidden"],), max_iter=config["epochs"], alpha=config["alpha"],
                                   random_state=config["seed"])
        import warnings
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            self.model.fit(self._enc(ctxs), np.array(ys))

    def _enc(self, ctxs):
        W, V = self.config["window"], self.V
        M = np.zeros((len(ctxs), W * V), np.float32)
        for n, c in enumerate(ctxs):
            for j, t in enumerate(c):
                if t in self.ix:
                    M[n, j * V + self.ix[t]] = 1
        return M

    def probs(self, tokens: list[str]) -> np.ndarray:
        W = self.config["window"]
        toks = (["<pad>"] * W + tokens)[-W:]
        c = [t if (t in self.ix or t == "<pad>") else "<unk>" for t in toks]
        p = np.zeros(self.V)
        p[self.model.classes_] = self.model.predict_proba(self._enc([c]))[0]
        return p / p.sum()

    def generate(self, prompt: list[str], temperature: float = 0.0, top_p: float = 1.0, seed: int = 0, max_new: int = 30):
        g = np.random.default_rng(seed)
        toks, steps = list(prompt), []
        for _ in range(max_new):
            p = self.probs(toks)
            q = apply_temperature(p, temperature) if temperature > 0 else p
            if temperature == 0:
                i = int(np.argmax(p))
            else:
                q = apply_top_p(q, top_p)
                i = int(g.choice(self.V, p=q))
            o = np.argsort(-p)[:3]
            steps.append({"token": self.vocab[i], "p": round(float(p[i]), 3), "top": [[self.vocab[j], round(float(p[j]), 3)] for j in o]})
            if self.vocab[i] == END:
                break
            toks.append(self.vocab[i])
        return steps


def apply_temperature(p: np.ndarray, t: float) -> np.ndarray:
    logit = np.log(np.maximum(p, 1e-12)) / t
    q = np.exp(logit - logit.max())
    return q / q.sum()


def apply_top_p(q: np.ndarray, top_p: float) -> np.ndarray:
    if top_p >= 1:
        return q
    o = np.argsort(-q)
    keep = o[: int(np.searchsorted(np.cumsum(q[o]), top_p)) + 1]
    out = np.zeros_like(q)
    out[keep] = q[keep]
    return out / out.sum()


def answer_text(steps) -> str:
    return " ".join(s["token"] for s in steps if s["token"] != END)


def pretty(text: str) -> str:
    s = text.replace("snake_plant", "snake plant").replace("peace_lily", "peace lily").replace(" ,", ",").replace(" .", ".").replace(" ?", "?")
    s = s.replace(" i ", " I ")
    return s[:1].upper() + s[1:]


def build(config: dict = CONFIG) -> dict:
    lm = TinyLM(config)
    prompt = config["prompt"].split()
    valid = set().union(*valid_water_answers().values())

    greedy = lm.generate(prompt)
    lead = prompt + ["water", "it"]
    p = lm.probs(lead)
    o = np.argsort(-p)
    nextTop = [[lm.vocab[i], round(float(p[i]), 3)] for i in o[:6]]

    temps = []
    for t in config["temps"]:
        q = apply_temperature(p, t)
        oq = np.argsort(-q)
        samples = [answer_text(lm.generate(prompt, t, seed=s)) for s in range(config["nSamples"])]
        temps.append({
            "t": t,
            "top": [[lm.vocab[i], round(float(q[i]), 3)] for i in oq[:5]],
            "mode": pretty(max(sorted(set(samples)), key=samples.count)),
            "modeCount": max(samples.count(x) for x in set(samples)),
            "variant": pretty(next((x for x in samples if x.split()[2] != max(sorted(set(samples)), key=samples.count).split()[2]), samples[0])),
            "wanderExample": pretty(next((x for x in samples if x not in valid), "")),
            "distinct": len(set(samples)),
            "wander": sum(x not in valid for x in samples),
        })

    # top-p at the hottest temperature, at the first answer word
    tHot = config["temps"][-1]
    qh = apply_temperature(p, tHot)
    oh = np.argsort(-qh)
    cum = np.cumsum(qh[oh])
    kept = int(np.searchsorted(cum, config["topP"])) + 1
    hotP = [answer_text(lm.generate(prompt, tHot, config["topP"], seed=s)) for s in range(config["nSamples"])]
    topp = {
        "t": tHot,
        "top": [[lm.vocab[i], round(float(qh[i]), 3)] for i in oh[:12]],
        "kept": kept,
        "keptMass": round(float(cum[kept - 1]), 3),
        "dropped": lm.V - kept,
        "tailMass": round(float(1 - cum[kept - 1]), 3),
        "wanderWithout": temps[-1]["wander"],
        "wanderWith": sum(x not in valid for x in hotP),
    }

    unseen = lm.generate(config["unseen"].split())
    return {
        "provenance": provenance(),
        "config": config,
        "nDialogues": config["dialogues"],
        "nExamples": lm.nExamples,
        "vocabSize": lm.V,
        "lossCurve": [round(float(v), 3) for v in lm.model.loss_curve_],
        "trainingSample": lm.docs[0],
        "prompt": prompt,
        "promptText": pretty(config["prompt"]),
        "greedy": greedy,
        "answer": pretty(answer_text(greedy)),
        "nextTop": nextTop,
        "p1": nextTop[0][1],
        "temps": temps,
        "topP": topp,
        "unseenPrompt": pretty(config["unseen"]),
        "unseen": unseen,
        "unseenAnswer": pretty(answer_text(unseen)),
    }
