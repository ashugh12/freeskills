# Grade what changed in the world, over several attempts.
def grade(database):
    return database.get("booking") == {"day": "Friday", "seats": 2}

attempts = [
    ("Booked for Friday!", {"booking": {"day": "Friday", "seats": 2}}),
    ("Booked for Friday!", {}),                       # said it, did not do it
    ("All set.", {"booking": {"day": "Friday", "seats": 2}}),
]
results = [grade(database) for _, database in attempts]
rate = sum(results) / len(results)

print(results)                                        # [True, False, True]
print(f"at least one of 3 works: {1 - (1 - rate) ** 3:.0%}")   # 96%
print(f"all 3 work:              {rate ** 3:.0%}")             # 30%
