# Decide by risk, and make repeated actions harmless.
RISK = {"read_file": "allow", "send_email": "ask", "delete_database": "deny"}
done = {}

def execute(tool, key, approve):
    rule = RISK.get(tool, "deny")              # unknown tools are refused
    if rule == "deny":
        return "refused"
    if key in done:
        return f"already done: {done[key]}"    # safe to retry
    if rule == "ask" and not approve(tool):
        return "waiting for a person"
    done[key] = f"{tool} ok"
    return done[key]

print(execute("delete_database", "k1", lambda t: True))   # refused
print(execute("send_email", "k2", lambda t: False))       # waiting for a person
print(execute("send_email", "k2", lambda t: True))        # send_email ok
print(execute("send_email", "k2", lambda t: True))        # already done: ...
