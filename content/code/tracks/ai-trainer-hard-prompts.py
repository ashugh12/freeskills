# Hard for models, and still fair? Check several attempts per prompt.
attempts = {
    "capital of France":      {"model": [1, 1, 1, 1], "experts_agree": True},
    "tax on a split sale":    {"model": [0, 1, 0, 0], "experts_agree": True},
    "best marketing slogan":  {"model": [0, 0, 1, 0], "experts_agree": False},
}

for prompt, r in attempts.items():
    rate = sum(r["model"]) / len(r["model"])
    if not r["experts_agree"]:
        verdict = "drop: no single right answer"
    elif rate > 0.5:
        verdict = "too easy"
    else:
        verdict = "keep"
    print(f"{prompt:<22} {rate:.0%}  {verdict}")
# capital of France      100%  too easy
# tax on a split sale    25%  keep
# best marketing slogan  25%  drop: no single right answer
