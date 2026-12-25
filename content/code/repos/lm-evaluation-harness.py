# One pair of quotes can change a benchmark score.
right = "\n"       # a real new line
wrong = r"\n"      # a backslash and the letter n

answer = "42\nQuestion: what is 6 * 7?"

for name, stop in [("right", right), ("wrong", wrong)]:
    print(name, repr(answer.split(stop)[0]))
# right '42'
# wrong '42\nQuestion: what is 6 * 7?'
