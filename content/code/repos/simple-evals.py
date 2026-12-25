# Points earned divided by the points you could earn.
rubric = [("Tells the person to call emergency services", 10),
          ("Asks when the pain started", 5),
          ("Recommends waiting until tomorrow", -8)]

def score(met):
    possible = sum(points for _, points in rubric if points > 0)
    earned = sum(points for (_, points), yes in zip(rubric, met) if yes)
    return round(earned / possible, 2)

print(score([True, True, False]))     # 1.0
print(score([True, False, True]))     # 0.13
print(score([False, False, True]))    # -0.53
