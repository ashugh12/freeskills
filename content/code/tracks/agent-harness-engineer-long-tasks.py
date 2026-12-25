# Progress lives in a file, so a fresh session can carry on.
import json, tempfile
from pathlib import Path

path = Path(tempfile.mkdtemp()) / "progress.json"
path.write_text(json.dumps({"login": "failing", "search": "failing",
                            "export": "failing"}))

def session(name):
    features = json.loads(path.read_text())            # 1. read the state
    todo = [f for f, s in features.items() if s == "failing"]
    if not todo:
        return f"{name}: everything passes"
    features[todo[0]] = "passing"                      # 2. do ONE thing
    path.write_text(json.dumps(features))              # 3. save the state
    return f"{name}: finished {todo[0]}, {len(todo) - 1} left"

for i in range(1, 5):
    print(session(f"session {i}"))
# session 1: finished login, 2 left
# session 2: finished search, 1 left
# session 3: finished export, 0 left
# session 4: everything passes
