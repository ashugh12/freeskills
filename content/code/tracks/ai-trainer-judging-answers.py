# Do two reviewers really agree, or is it partly luck?
from collections import Counter

first  = ["A", "A", "B", "A", "B", "A", "A", "B", "A", "A"]
second = ["A", "A", "B", "A", "A", "A", "A", "B", "B", "A"]

n = len(first)
observed = sum(x == y for x, y in zip(first, second)) / n
c1, c2 = Counter(first), Counter(second)
by_luck = sum(c1[k] * c2[k] for k in c1) / n ** 2
kappa = (observed - by_luck) / (1 - by_luck)

print(f"agree {observed:.0%}, expected by luck {by_luck:.0%}, kappa {kappa:.2f}")
# agree 80%, expected by luck 58%, kappa 0.52
