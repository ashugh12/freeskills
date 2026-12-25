# The three parts of an eval, without the framework.
dataset = [{"input": "2 + 2", "target": "4"},
           {"input": "3 * 5", "target": "15"},
           {"input": "10 / 4", "target": "2.5"}]

def solver(question):                       # stands in for the model
    a, op, b = question.split()
    return str({"+": int(a) + int(b), "*": int(a) * int(b),
                "/": int(a) // int(b)}[op])  # a mistake on purpose

def scorer(output, target):
    return output == target

results = [scorer(solver(row["input"]), row["target"]) for row in dataset]
print(results, f"{sum(results) / len(results):.0%}")   # [True, True, False] 67%
