import numpy as np

def attention(Q, K, V):
    scores = Q @ K.T / np.sqrt(K.shape[-1])
    # Causal mask: a token may not look at later tokens.
    scores[np.triu_indices_from(scores, k=1)] = -np.inf
    weights = np.exp(scores - scores.max(-1, keepdims=True))
    weights /= weights.sum(-1, keepdims=True)
    return weights @ V, weights

x = np.random.default_rng(0).normal(size=(4, 8))   # 4 tokens, 8 dims
out, weights = attention(x, x, x)

print(out.shape)                          # (4, 8)
print(np.allclose(weights.sum(-1), 1))    # True
print(weights[0])                         # [1. 0. 0. 0.]
