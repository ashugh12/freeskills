from collections import defaultdict

def reciprocal_rank_fusion(rankings, k=60):
    scores = defaultdict(float)
    for ranking in rankings:
        for position, doc in enumerate(ranking, start=1):
            scores[doc] += 1 / (k + position)
    return sorted(scores, key=scores.get, reverse=True)

# The same question, phrased three ways, gives three rankings.
rankings = [
    ["pricing", "refunds", "billing"],
    ["refunds", "billing", "terms"],
    ["refunds", "pricing", "contact"],
]
print(reciprocal_rank_fusion(rankings))
# ['refunds', 'pricing', 'billing', 'terms', 'contact']
