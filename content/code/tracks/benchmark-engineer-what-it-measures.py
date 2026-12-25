# Run lazy strategies first. If they score well, the benchmark is broken.
questions = [("Is the refund allowed?", "yes")] * 78 + \
            [("Is the refund allowed?", "no")] * 22

baselines = {
    "always yes": lambda q: "yes",
    "empty answer": lambda q: "",
}
for name, answer in baselines.items():
    score = sum(answer(q) == gold for q, gold in questions) / len(questions)
    print(f"{name:<13} {score:.0%}")
# always yes    78%
# empty answer  0%
