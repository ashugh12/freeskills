# A bigram model: predict the next word by counting.
from collections import Counter, defaultdict

text = "the agent calls the tool and the tool returns the result"
tokens = text.split()

following = defaultdict(Counter)
for current, nxt in zip(tokens, tokens[1:]):
    following[current][nxt] += 1

def next_word_probs(word):
    counts = following[word]
    total = sum(counts.values())
    return {w: c / total for w, c in counts.items()}

print(next_word_probs("the"))
# {'agent': 0.25, 'tool': 0.5, 'result': 0.25}
