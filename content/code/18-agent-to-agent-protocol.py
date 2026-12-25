# The core idea of A2A, simplified: discover an agent, then track a task.
card = {
    "name": "Invoice checker",
    "description": "Finds errors in supplier invoices",
    "skills": [{"id": "check", "name": "Check an invoice"}],
}

ALLOWED = {
    "submitted": {"working"},
    "working": {"input-required", "completed", "failed"},
    "input-required": {"working"},
}

class Task:
    def __init__(self):
        self.state, self.history = "submitted", ["submitted"]

    def move(self, new_state):
        if new_state not in ALLOWED.get(self.state, set()):
            raise ValueError(f"{self.state} -> {new_state} is not allowed")
        self.state = new_state
        self.history.append(new_state)

task = Task()
for state in ["working", "input-required", "working", "completed"]:
    task.move(state)
print(card["name"], task.history)
# Invoice checker ['submitted', 'working', 'input-required', 'working', 'completed']
