from math import exp, inf, sqrt


def softmax(scores):
    top = max(scores)
    parts = [exp(s - top) for s in scores]
    return [p / sum(parts) for p in parts]


def attention(questions, labels, contents, mask=False):
    result = []
    for i, q in enumerate(questions):
        # How well does this word's question fit each word's label?
        scores = [sum(a * b for a, b in zip(q, k)) / sqrt(len(q)) for k in labels]
        if mask:
            # The missing step: words that come later do not exist yet.
            scores = [s if j <= i else -inf for j, s in enumerate(scores)]
        weights = softmax(scores)
        print([round(w, 2) for w in weights])
        result.append([sum(w * c[d] for w, c in zip(weights, contents)) for d in range(len(contents[0]))])
    return result


words = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]]
print("Every word sees all words:")
attention(words, words, words)
print("Every word sees only the past:")
attention(words, words, words, mask=True)
