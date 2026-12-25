# The whole idea of an agent, with a scripted stand-in for the model.
def calculator(a, b):
    return a * b

TOOLS = {"calculator": calculator}

def model(messages):                       # swap in a real LLM call here
    if messages[-1]["role"] == "tool":
        return {"answer": f"The total is {messages[-1]['content']}."}
    return {"tool": "calculator", "args": {"a": 12, "b": 7}}

def run(question, max_steps=5):
    messages = [{"role": "user", "content": question}]
    for _ in range(max_steps):             # always set a limit
        reply = model(messages)
        if "answer" in reply:
            return reply["answer"]
        result = TOOLS[reply["tool"]](**reply["args"])
        messages.append({"role": "assistant", "content": str(reply)})
        messages.append({"role": "tool", "content": str(result)})
    return "Stopped: step limit reached."

print(run("What do 12 licences at 7 dollars cost?"))
# The total is 84.
