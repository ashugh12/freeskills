# Read the rules before you write code. This finds the lines that matter.
# Run it inside a project you want to help.
import re
from pathlib import Path

rules = ["CONTRIBUTING.md", "AGENTS.md", ".github/PULL_REQUEST_TEMPLATE.md"]
topics = {
    "AI rules": r"\b(AI|agent|generated|LLM|Copilot)\b",
    "Claiming": r"\b(assign|claim|accepted|open an issue|first)\b",
    "Testing": r"\b(test|pytest|lint)\b",
}
found = [Path(name) for name in rules if Path(name).exists()]
print("rule files:", [str(f) for f in found] or "none, so ask in an issue first")

for topic, pattern in topics.items():
    print(f"\n{topic}")
    for file in found:
        for number, line in enumerate(file.read_text(encoding="utf-8").splitlines(), 1):
            if re.search(pattern, line):
                print(f"  {file.name}:{number}  {line.strip()[:90]}")
