# The loop owns the limits. The model never decides its own budget.
def run(model, tools, task, max_steps=6, max_tokens=1000):
    history, used, last_call = [task], 0, None
    for step in range(1, max_steps + 1):
        action = model(history)
        used += action["tokens"]
        if used > max_tokens:
            return "stopped: token budget", step
        if "answer" in action:
            return action["answer"], step
        call = (action["tool"], action["input"])
        if call == last_call:
            return "stopped: repeating itself", step
        last_call = call
        history.append(tools[action["tool"]](action["input"]))
    return "stopped: step limit", max_steps

def stuck(history):                       # a model that never learns
    return {"tool": "search", "input": "refund", "tokens": 100}

print(run(stuck, {"search": lambda q: "no results"}, "Find the refund policy"))
# ('stopped: repeating itself', 2)
