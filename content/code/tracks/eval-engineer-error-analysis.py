# After reading traces, count the FIRST thing that went wrong in each.
from collections import Counter

notes = ["wrong tool", "missed policy", "wrong tool", "ok", "bad date",
         "wrong tool", "ok", "missed policy", "wrong tool", "ok"]

failures = Counter(n for n in notes if n != "ok")
total, running = sum(failures.values()), 0
for name, count in failures.most_common():
    running += count
    print(f"{name:<14} {count}  {running / total:.0%} of failures so far")
# wrong tool     4  57% of failures so far
# missed policy  2  86% of failures so far
# bad date       1  100% of failures so far
