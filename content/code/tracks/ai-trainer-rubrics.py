# Score = points earned / points available, kept between 0 and 1.
rubric = [
    ("States that the refund window is 30 days", 9),
    ("Tells the customer how to appeal", 4),
    ("Is polite", 1),
    ("Promises a refund that policy does not allow", -9),
]

def score(met):
    earned = sum(w for (_, w), ok in zip(rubric, met) if ok)
    available = sum(w for _, w in rubric if w > 0)
    return round(min(1, max(0, earned / available)), 2)

print(score([True, True, True, False]))       # 1
print(score([True, False, True, False]))      # 0.71
print(score([True, True, True, True]))        # 0.36
print(score([False, False, True, True]))      # 0
