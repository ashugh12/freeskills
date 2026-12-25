from math import sqrt

def interval(score, n):
    """Approximate 95% interval for a pass rate over n independent tasks."""
    margin = 1.96 * sqrt(score * (1 - score) / n)
    return score - margin, score + margin

for n in (50, 200, 1000):
    a, b = interval(0.70, n), interval(0.74, n)
    print(f"n={n:<5} A {a[0]:.0%} to {a[1]:.0%}   B {b[0]:.0%} to {b[1]:.0%}")
# n=50    A 57% to 83%   B 62% to 86%
# n=200   A 64% to 76%   B 68% to 80%
# n=1000  A 67% to 73%   B 71% to 77%
