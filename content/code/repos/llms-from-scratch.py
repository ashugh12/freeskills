# Why the mask matters: which tokens may each token look at?
words = ["The", "cat", "sat", "down"]

for i, word in enumerate(words):
    row = ["yes" if j <= i else " - " for j in range(len(words))]
    print(f"{word:<5}", *row)
# The   yes  -   -   -
# cat   yes yes  -   -
# sat   yes yes yes  -
# down  yes yes yes yes
