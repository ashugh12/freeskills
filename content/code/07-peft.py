import numpy as np

rng = np.random.default_rng(0)
d, r, alpha = 1024, 8, 16

W = rng.normal(size=(d, d))               # frozen base weight
A = rng.normal(size=(r, d)) * 0.01        # trainable
B = np.zeros((d, r))                      # trainable, starts at zero

def forward(x):
    return W @ x + (alpha / r) * (B @ (A @ x))

x = rng.normal(size=d)
print(np.allclose(forward(x), W @ x))     # True: no change before training

trainable = A.size + B.size
print(f"{trainable:,} of {W.size:,} = {trainable / W.size:.1%}")
# 16,384 of 1,048,576 = 1.6%
