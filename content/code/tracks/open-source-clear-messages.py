# Check a pull request message before a busy person has to read it.
def problems(message):
    text = message.lower()
    found = []
    if len(message.split()) > 120:
        found.append("too long")
    if not any(w in text for w in ("fixes #", "closes #", "refs #")):
        found.append("link the issue")
    if "test" not in text:
        found.append("say how you tested it")
    for filler in ("this pr aims", "comprehensive", "robust", "seamless", "leverage"):
        if filler in text:
            found.append(f"cut '{filler}'")
    return found or ["good to send"]

before = "This PR aims to deliver a comprehensive and robust fix for averages."
after = """average([]) crashed. It now returns 0, as the docs say.
Tested with a new case in tests/test_stats.py. Fixes #42.
I used an AI tool to find the code path and wrote the fix myself."""

print(problems(before))
# ['link the issue', 'say how you tested it', "cut 'this pr aims'",
#  "cut 'comprehensive'", "cut 'robust'"]
print(problems(after))      # ['good to send']
