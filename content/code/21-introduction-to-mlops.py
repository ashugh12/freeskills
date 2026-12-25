# A release gate: ship the new version only if it earns it.
def release_gate(current, candidate, max_cost_increase=0.10):
    reasons = []
    if candidate["accuracy"] < current["accuracy"]:
        reasons.append("accuracy dropped")
    if candidate["cost"] > current["cost"] * (1 + max_cost_increase):
        reasons.append("cost rose more than 10%")
    if candidate["unsafe"] > 0:
        reasons.append("unsafe outputs found")
    return (not reasons, reasons)

current   = {"accuracy": 0.86, "cost": 0.010, "unsafe": 0}
candidate = {"accuracy": 0.89, "cost": 0.014, "unsafe": 0}

print(release_gate(current, candidate))
# (False, ['cost rose more than 10%'])
