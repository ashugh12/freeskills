# Flag test questions that share long word runs with known public text.
def runs(text, n=6):
    words = text.lower().split()
    return {tuple(words[i:i + n]) for i in range(len(words) - n + 1)}

def overlap(question, corpus):
    mine = runs(question)
    return len(mine & runs(corpus)) / len(mine) if mine else 0.0

public = "a train leaves the city at noon and travels north at sixty km per hour"
copied = "A train leaves the city at noon and travels north"
fresh = "Two cyclists start from opposite ends of a bridge at dawn"

print(f"{overlap(copied, public):.0%}")       # 100%
print(f"{overlap(fresh, public):.0%}")        # 0%
