import numpy as np

rng = np.random.default_rng(0)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], float)
y = np.array([[0], [1], [1], [0]], float)          # XOR

W1, b1 = rng.normal(size=(2, 8)), np.zeros(8)
W2, b2 = rng.normal(size=(8, 1)), np.zeros(1)

for step in range(3000):
    h = np.tanh(X @ W1 + b1)                       # forward
    p = 1 / (1 + np.exp(-(h @ W2 + b2)))

    d2 = (p - y) / len(X)                          # backward
    d1 = (d2 @ W2.T) * (1 - h ** 2)
    W2 -= 0.5 * h.T @ d2;  b2 -= 0.5 * d2.sum(0)
    W1 -= 0.5 * X.T @ d1;  b1 -= 0.5 * d1.sum(0)

print(p.round().ravel())                           # [0. 1. 1. 0.]
