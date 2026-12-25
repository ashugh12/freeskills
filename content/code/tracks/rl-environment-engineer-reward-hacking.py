# A "solution" that passes the visible tests without solving anything.
def honest(n):
    return n * n

def cheat(n):
    return {2: 4, 3: 9}.get(n, 0)          # memorised the visible tests

visible = [(2, 4), (3, 9)]
hidden = [(5, 25), (-4, 16), (0, 0)]

def passed(solution, tests):
    return sum(solution(x) == y for x, y in tests) / len(tests)

for name, solution in [("honest", honest), ("cheat", cheat)]:
    v, h = passed(solution, visible), passed(solution, hidden)
    flag = "  <- check this one" if v - h > 0.3 else ""
    print(f"{name:<7} visible {v:.2f}  hidden {h:.2f}{flag}")
# honest  visible 1.00  hidden 1.00
# cheat   visible 1.00  hidden 0.33  <- check this one
