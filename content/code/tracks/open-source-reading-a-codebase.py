# Which files does everything else depend on? Start reading there.
# Run it inside any Python project.
import ast
from collections import Counter
from pathlib import Path

root = Path(".")
skip = {"node_modules", ".venv", "venv", ".git", "tests"}
files = [f for f in root.rglob("*.py") if not skip & set(f.parts)]

used = Counter()
for file in files:
    try:
        tree = ast.parse(file.read_text(encoding="utf-8"))
    except (SyntaxError, UnicodeDecodeError):
        continue
    for node in ast.walk(tree):
        if isinstance(node, ast.ImportFrom) and node.module:
            used[node.module.split(".")[-1]] += 1
        elif isinstance(node, ast.Import):
            used.update(name.name.split(".")[-1] for name in node.names)

names = {f.stem: f for f in files}
print(f"{len(files)} Python files")
for name, count in used.most_common():
    if name in names:
        print(f"{count:>3}  {names[name]}")
