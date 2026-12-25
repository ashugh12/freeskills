import numpy as np

# Toy 3-number embeddings. A real model returns hundreds of numbers.
vectors = {
    "refund":     [0.9, 0.1, 0.0],
    "money back": [0.8, 0.2, 0.1],
    "dark mode":  [0.0, 0.1, 0.9],
}

def cosine(a, b):
    a, b = np.array(a), np.array(b)
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

query = vectors["refund"]
for text, vector in vectors.items():
    print(f"{text:<11} {cosine(query, vector):.2f}")
# refund      1.00
# money back  0.98
# dark mode   0.01
