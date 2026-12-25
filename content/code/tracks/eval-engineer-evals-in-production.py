# Compare two versions on the same cases, not only on their averages.
old = [1, 1, 0, 1, 0, 1, 1, 0, 1, 1]
new = [1, 1, 1, 1, 1, 0, 1, 1, 1, 0]

fixed = [i for i, (a, b) in enumerate(zip(old, new)) if b > a]
broke = [i for i, (a, b) in enumerate(zip(old, new)) if b < a]
must_pass = {5}                               # cases that may never regress

print(f"average {sum(old)}/10 -> {sum(new)}/10")            # 7/10 -> 8/10
print("fixed", fixed, "broke", broke)         # fixed [2, 4, 7] broke [5, 9]
print("BLOCK" if must_pass & set(broke) else "SHIP")        # BLOCK
