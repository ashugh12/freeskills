# Is this change small enough to review? Run it before you open a PR.
import subprocess

def size(numstat):
    files = [line.split("\t") for line in numstat.strip().splitlines()]
    lines = sum(int(a) + int(d) for a, d, _ in files if a != "-")
    tests = any("test" in name for _, _, name in files)
    return len(files), lines, tests

def advice(files, lines, tests):
    if files == 0:
        return "nothing changed yet"
    if lines > 200 or files > 6:
        return "too big: split it"
    if not tests:
        return "add a test, or say why none is needed"
    return "ready for your own review"

changed = subprocess.run(["git", "diff", "HEAD", "--numstat"],
                         capture_output=True, text=True).stdout
print(advice(*size(changed)))
print(advice(*size("8\t2\tsrc/stats.py\n14\t0\ttests/test_stats.py")))
# ready for your own review
