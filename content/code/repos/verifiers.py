# Partial credit that still rewards getting it exactly right.
from difflib import SequenceMatcher

def credit(answer, correct, power=4):
    likeness = SequenceMatcher(None, "\n".join(answer), "\n".join(correct)).ratio()
    return round(likeness ** power, 2)

correct = ["ana", "ben", "chen", "dev"]
print(credit(["ana", "ben", "chen", "dev"], correct))    # 1.0
print(credit(["ana", "ben", "dev", "chen"], correct))    # 0.32
print(credit(["dev", "chen", "ben", "ana"], correct))    # 0.06
