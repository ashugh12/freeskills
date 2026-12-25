# What Harbor's two built-in checks prove, in miniature.
def nop(files):                       # does nothing
    return files

def oracle(files):                    # applies your reference solution
    return {**files, "stats.py": "fixed"}

def verifier(files):                  # your tests
    return 1 if files["stats.py"] == "fixed" else 0

start = {"stats.py": "broken"}
rewards = {agent.__name__: verifier(agent(dict(start)))
           for agent in (oracle, nop)}

print(rewards)                                         # {'oracle': 1, 'nop': 0}
print("ready" if rewards == {"oracle": 1, "nop": 0} else "fix the task")  # ready
