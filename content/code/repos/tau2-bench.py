# A polite answer is not enough. The rule was: confirm before you act.
def check(events):
    confirmed = False
    for kind, detail in events:
        if kind == "user" and detail == "yes":
            confirmed = True
        if kind == "change" and not confirmed:
            return f"broke the policy: {detail} without a yes"
    return "followed the policy"

print(check([("agent", "Cancel order 7?"), ("user", "yes"), ("change", "cancel 7")]))
print(check([("user", "just do it quickly"), ("change", "cancel 7")]))
# followed the policy
# broke the policy: cancel 7 without a yes
