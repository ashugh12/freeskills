# Think, act, observe, with a scripted stand-in for the model.
def weather(city):
    return {"New York": "15C, cloudy"}.get(city, "unknown")

def model(notes):
    if not notes:
        return {"thought": "I need live data.", "act": ("weather", "New York")}
    return {"thought": "I have what I need.", "answer": f"It is {notes[-1]}."}

notes = []
while True:
    step = model(notes)
    print("Thought:    ", step["thought"])
    if "answer" in step:
        print("Answer:     ", step["answer"])
        break
    tool, value = step["act"]
    print("Action:     ", tool, value)
    notes.append(weather(value))
    print("Observation:", notes[-1])
