# GRPO compares attempts at the same task with each other.
from statistics import mean, pstdev

def advantages(rewards):
    spread = pstdev(rewards)
    if spread == 0:
        return [0.0] * len(rewards)        # nothing to learn from
    return [round((r - mean(rewards)) / spread, 2) for r in rewards]

groups = {
    "too hard": [0, 0, 0, 0],
    "useful":   [0, 1, 0, 0],
    "too easy": [1, 1, 1, 1],
}
for name, rewards in groups.items():
    print(f"{name:<9}", advantages(rewards))
# too hard  [0.0, 0.0, 0.0, 0.0]
# useful    [-0.58, 1.73, -0.58, -0.58]
# too easy  [0.0, 0.0, 0.0, 0.0]
