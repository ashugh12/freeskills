# Check a judge against human labels before you trust it. True = failure.
human = [True, True, True, True, False, False, False, False, False, False]
judge = [True, True, True, False, False, False, False, False, True, False]

caught = sum(h and j for h, j in zip(human, judge))
cleared = sum(not h and not j for h, j in zip(human, judge))

tpr = caught / sum(human)                      # real failures it caught
tnr = cleared / (len(human) - sum(human))      # good answers it let pass
print(f"TPR {tpr:.0%}, TNR {tnr:.0%}")         # TPR 75%, TNR 83%
