# Good tools return a little, say what is missing, and explain errors.
ORDERS = [{"id": f"A{i}", "status": "late" if i % 3 == 0 else "sent"}
          for i in range(1, 41)]

def find_orders(status, limit=3):
    known = sorted({o["status"] for o in ORDERS})
    if status not in known:
        return f"No status '{status}'. Use one of: {', '.join(known)}."
    matches = [o["id"] for o in ORDERS if o["status"] == status]
    text = ", ".join(matches[:limit])
    if len(matches) > limit:
        text += f" (showing {limit} of {len(matches)}, raise limit to see more)"
    return text

print(find_orders("delayed"))   # No status 'delayed'. Use one of: late, sent.
print(find_orders("late"))
# A3, A6, A9 (showing 3 of 13, raise limit to see more)
