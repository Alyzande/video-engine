"""Convolutional networks lesson data.

Run:  python3 compute/run.py cnn
Out:  data/generated/cnn.json

Real data: scikit-learn's handwritten digits (1,797 scans, 8x8 pixels, values 0-16). Each digit is
placed on a 12x12 card with a two-pixel blank border, so it can be moved a pixel in any direction
without cutting anything off.

Two networks, both trained here on the same 70% of the digits and tested on the other 30%:
- a small convolutional network written in NumPy: 3x3 convolution (8 filters), ReLU, 2x2 max pooling,
  3x3 convolution (16 filters), ReLU, 2x2 max pooling, then a dense layer to the 10 digits;
  trained with Adam on cross-entropy. Its gradients are checked numerically in the tests.
- a plain (fully connected) network: scikit-learn's MLPClassifier with one hidden layer of 32 units.

The shift test moves every test digit one pixel (right, left, down and up in turn) and averages the
four accuracies. Neither network saw shifted digits in training.

Scene 3 slides a hand-made vertical-edge filter over one digit (no learning involved).
"""
from __future__ import annotations

import warnings

import numpy as np
from sklearn.datasets import load_digits
from sklearn.exceptions import ConvergenceWarning
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

from edu.common import provenance

CONFIG = {
    "seed": 0,
    "pad": 2,
    "testSize": 0.3,
    "filters1": 8,
    "filters2": 16,
    "epochs": 40,
    "lr": 0.005,
    "batch": 32,
    "hidden": 32,
    "exampleClass": 4,
    "edgeFilter": [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]],
}
OFFSETS = [(i, j) for i in range(3) for j in range(3)]
SHIFTS = [(1, 0), (-1, 0), (0, 1), (0, -1)]  # (dx, dy): right, left, down, up


# ---------- a small NumPy CNN (images N,H,W,C) ----------

class Conv:
    """3x3 convolution with zero padding ('same' size), as a cross-correlation like most libraries."""

    def __init__(self, cin, cout, rng):
        self.W = rng.normal(0, np.sqrt(2 / (9 * cin)), (3, 3, cin, cout))
        self.b = np.zeros(cout)

    def forward(self, X):
        N, H, W, C = X.shape
        P = np.pad(X, ((0, 0), (1, 1), (1, 1), (0, 0)))
        self.cols = np.stack([P[:, i:i + H, j:j + W, :] for i, j in OFFSETS], 3)  # N,H,W,9,C
        self.shape = X.shape
        return np.einsum("nhwkc,kco->nhwo", self.cols, self.W.reshape(9, *self.W.shape[2:])) + self.b

    def backward(self, G):
        self.gW = np.einsum("nhwkc,nhwo->kco", self.cols, G).reshape(self.W.shape)
        self.gb = G.sum((0, 1, 2))
        dcols = np.einsum("nhwo,kco->nhwkc", G, self.W.reshape(9, *self.W.shape[2:]))
        N, H, W, C = self.shape
        dP = np.zeros((N, H + 2, W + 2, C))
        for k, (i, j) in enumerate(OFFSETS):
            dP[:, i:i + H, j:j + W, :] += dcols[:, :, :, k, :]
        return dP[:, 1:-1, 1:-1, :]

    def params(self):
        return [("W", "gW"), ("b", "gb")]


class Relu:
    def forward(self, X):
        self.mask = X > 0
        return X * self.mask

    def backward(self, G):
        return G * self.mask

    def params(self):
        return []


class Pool:
    """2x2 max pooling; ties share the gradient."""

    def forward(self, X):
        N, H, W, C = X.shape
        R = X.reshape(N, H // 2, 2, W // 2, 2, C)
        M = R.max((2, 4))
        mask = R == M[:, :, None, :, None, :]
        self.mask = mask / mask.sum((2, 4), keepdims=True)
        self.shape = X.shape
        return M

    def backward(self, G):
        return (self.mask * G[:, :, None, :, None, :]).reshape(self.shape)

    def params(self):
        return []


class Dense:
    def __init__(self, nin, nout, rng):
        self.W = rng.normal(0, np.sqrt(1 / nin), (nin, nout))
        self.b = np.zeros(nout)

    def forward(self, X):
        self.shape = X.shape
        self.X = X.reshape(len(X), -1)
        return self.X @ self.W + self.b

    def backward(self, G):
        self.gW = self.X.T @ G
        self.gb = G.sum(0)
        return (G @ self.W.T).reshape(self.shape)

    def params(self):
        return [("W", "gW"), ("b", "gb")]


class CNN:
    def __init__(self, size, f1, f2, rng):
        s = size // 4
        self.layers = [Conv(1, f1, rng), Relu(), Pool(), Conv(f1, f2, rng), Relu(), Pool(), Dense(s * s * f2, 10, rng)]

    def logits(self, X):
        A = X[..., None]
        for layer in self.layers:
            A = layer.forward(A)
        return A

    def activations(self, X):
        """Outputs of every layer for a batch of images."""
        A, out = X[..., None], []
        for layer in self.layers:
            A = layer.forward(A)
            out.append(A)
        return out

    def loss_and_grads(self, X, y):
        Z = self.logits(X)
        Z = Z - Z.max(1, keepdims=True)
        P = np.exp(Z)
        P /= P.sum(1, keepdims=True)
        n = len(X)
        loss = float(-np.log(P[np.arange(n), y]).mean())
        G = P.copy()
        G[np.arange(n), y] -= 1
        G /= n
        for layer in reversed(self.layers):
            G = layer.backward(G)
        return loss

    def predict(self, X):
        return self.logits(X).argmax(1)

    def n_params(self):
        return int(sum(getattr(l, p).size for l in self.layers for p, _ in l.params()))


def train_cnn(Xtr, ytr, config):
    rng = np.random.default_rng(config["seed"])
    net = CNN(Xtr.shape[1], config["filters1"], config["filters2"], rng)
    slots = [(l, p, g) for l in net.layers for p, g in l.params()]
    m = [np.zeros_like(getattr(l, p)) for l, p, _ in slots]
    v = [np.zeros_like(getattr(l, p)) for l, p, _ in slots]
    t, losses = 0, []
    for _ in range(config["epochs"]):
        order = rng.permutation(len(Xtr))
        total = 0.0
        for k in range(0, len(Xtr), config["batch"]):
            b = order[k:k + config["batch"]]
            total += net.loss_and_grads(Xtr[b], ytr[b]) * len(b)
            t += 1
            for (l, p, g), mi, vi in zip(slots, m, v):
                grad = getattr(l, g)
                mi *= 0.9
                mi += 0.1 * grad
                vi *= 0.999
                vi += 0.001 * grad * grad
                getattr(l, p)[...] -= config["lr"] * (mi / (1 - 0.9 ** t)) / (np.sqrt(vi / (1 - 0.999 ** t)) + 1e-8)
        losses.append(total / len(Xtr))
    return net, losses


def shift(X, dx, dy):
    """Move images dx pixels right and dy pixels down, filling with blank (zero) pixels."""
    out = np.zeros_like(X)
    H, W = X.shape[-2:]
    out[..., max(dy, 0):H + min(dy, 0), max(dx, 0):W + min(dx, 0)] = \
        X[..., max(-dy, 0):H - max(dy, 0), max(-dx, 0):W - max(dx, 0)]
    return out


def correlate_same(img, k):
    """3x3 filter slid over the image with zero padding: output[i, j] = sum(patch * k)."""
    P = np.pad(img, 1)
    H, W = img.shape
    return np.array([[float((P[i:i + 3, j:j + 3] * k).sum()) for j in range(W)] for i in range(H)])


def r2(a):
    return [[round(float(v), 4) for v in row] for row in np.asarray(a)]


def build(config: dict = CONFIG) -> dict:
    d = load_digits()
    X8 = d.images / 16.0
    y = d.target
    pad = config["pad"]
    X = np.pad(X8, ((0, 0), (pad, pad), (pad, pad)))
    idx = np.arange(len(y))
    itr, ite = train_test_split(idx, test_size=config["testSize"], random_state=0, stratify=y)
    Xtr, Xte, ytr, yte = X[itr], X[ite], y[itr], y[ite]

    net, losses = train_cnn(Xtr, ytr, config)
    accCnn = float(np.mean(net.predict(Xte) == yte))
    accCnnShifts = [float(np.mean(net.predict(shift(Xte, dx, dy)) == yte)) for dx, dy in SHIFTS]

    with warnings.catch_warnings():
        warnings.simplefilter("ignore", ConvergenceWarning)
        mlp = MLPClassifier(hidden_layer_sizes=(config["hidden"],), max_iter=800, random_state=config["seed"])
        mlp.fit(Xtr.reshape(len(Xtr), -1), ytr)
    flat = lambda A: A.reshape(len(A), -1)
    accDense = float(mlp.score(flat(Xte), yte))
    accDenseShifts = [float(mlp.score(flat(shift(Xte, dx, dy)), yte)) for dx, dy in SHIFTS]
    paramsDense = int(sum(w.size for w in mlp.coefs_) + sum(b.size for b in mlp.intercepts_))

    # Example digit: the first test digit of the chosen class that both networks read correctly, and that the
    # plain network misreads once moved one pixel right while the CNN still reads it.
    cnnR = net.predict(shift(Xte, 1, 0))
    denseR = mlp.predict(flat(shift(Xte, 1, 0)))
    ok = (yte == config["exampleClass"]) & (net.predict(Xte) == yte) & (mlp.predict(flat(Xte)) == yte) & (cnnR == yte) & (denseR != yte)
    e = int(np.where(ok)[0][0])
    img8 = X8[ite[e]]
    img = Xte[e]

    # Scene 2: the 64 inputs before and after a one-pixel move (on the 8x8 scan).
    img8s = shift(img8, 1, 0)
    changed = int(np.sum(np.abs(img8s - img8) > 1e-9))

    # Scene 3: a hand-made vertical-edge filter on the 8x8 scan.
    edge = np.array(config["edgeFilter"], float)
    edgeMap = correlate_same(img8, edge)

    # Scenes 4-5: learned filters and the network's own maps for the example digit.
    acts = net.activations(img[None])
    conv1 = net.layers[0]
    filters = [r2(conv1.W[:, :, 0, f]) for f in range(config["filters1"])]
    maps1 = [r2(acts[1][0, :, :, f]) for f in range(config["filters1"])]       # after ReLU, 12x12
    pooled1 = [r2(acts[2][0, :, :, f]) for f in range(config["filters1"])]     # 6x6
    maps2 = [r2(acts[4][0, :, :, f]) for f in range(config["filters2"])]       # 6x6 after ReLU
    pooled2 = [r2(acts[5][0, :, :, f]) for f in range(config["filters2"])]     # 3x3
    # Show the four second-layer maps that respond most to this digit.
    top2 = [int(i) for i in np.argsort(-acts[4][0].reshape(-1, config["filters2"]).sum(0), kind="stable")[:4]]

    # Gallery: one test digit of each class (the first of each), as scanned.
    gallery = [{"label": int(c), "pixels": r2(X8[ite[int(np.where(yte == c)[0][0])]])} for c in range(10)]

    return {
        "provenance": provenance(),
        "config": config,
        "nImages": int(len(y)), "nTrain": int(len(itr)), "nTest": int(len(ite)),
        "pixels": 64, "size": int(X.shape[1]),
        "nFilters": config["filters1"], "nFilters2": config["filters2"],
        "accCnn": accCnn, "accDense": accDense,
        "accCnnShifts": accCnnShifts, "accDenseShifts": accDenseShifts,
        "accCnnShift": float(np.mean(accCnnShifts)), "accDenseShift": float(np.mean(accDenseShifts)),
        "paramsCnn": net.n_params(), "paramsDense": paramsDense,
        "losses": losses,
        "gallery": gallery,
        "example": {"label": int(yte[e]), "img8": r2(img8), "img8Shifted": r2(img8s), "changed": changed,
                    "img": r2(img), "imgShifted": r2(shift(img, 1, 0)),
                    "cnnShifted": int(cnnR[e]), "denseShifted": int(denseR[e])},
        "edge": {"filter": r2(edge), "map": r2(edgeMap)},
        "filters": filters, "maps1": maps1, "pooled1": pooled1, "maps2": maps2, "pooled2": pooled2, "top2": top2,
    }
