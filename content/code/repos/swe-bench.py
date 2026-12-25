# Fixed the bug AND broke nothing. Only then is it resolved.
def share(results):
    return sum(results) / len(results) if results else 1

def verdict(fail_to_pass, pass_to_pass):
    fixed, kept = share(fail_to_pass), share(pass_to_pass)
    if fixed == 1 and kept == 1:
        return "resolved"
    if 0 < fixed < 1 and kept == 1:
        return "partly resolved"
    return "not resolved"

print(verdict([True, True], [True, True, True]))      # resolved
print(verdict([True, False], [True, True, True]))     # partly resolved
print(verdict([True, True], [True, False, True]))     # not resolved
