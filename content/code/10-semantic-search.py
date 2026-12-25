# Score any search system with two numbers.
def recall_at_k(ranked, relevant, k):
    return len(set(ranked[:k]) & relevant) / len(relevant)

def reciprocal_rank(ranked, relevant):
    for position, doc in enumerate(ranked, start=1):
        if doc in relevant:
            return 1 / position
    return 0.0

tests = [
    (["d3", "d1", "d7"], {"d1"}),          # found, second place
    (["d2", "d9", "d4"], {"d2", "d4"}),    # both found
    (["d5", "d6", "d8"], {"d1"}),          # missed
]

print(sum(recall_at_k(r, rel, 3) for r, rel in tests) / len(tests))
# 0.6666666666666666
print(sum(reciprocal_rank(r, rel) for r, rel in tests) / len(tests))
# 0.5
