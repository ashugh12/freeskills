# A task is valid only if the tests can tell broken from fixed.
def before(items):            # the bug: crashes on an empty list
    return sum(items) / len(items)

def after(items):             # the reference fix
    return sum(items) / len(items) if items else 0

tests = {
    "empty_list": lambda f: f([]) == 0,
    "normal_list": lambda f: f([2, 4]) == 3,
}
def run(test, f):
    try:
        return test(f)
    except Exception:
        return False

results = {name: (run(t, before), run(t, after)) for name, t in tests.items()}
fail_to_pass = [n for n, r in results.items() if r == (False, True)]
pass_to_pass = [n for n, r in results.items() if r == (True, True)]
print("fail to pass:", fail_to_pass)          # ['empty_list']
print("pass to pass:", pass_to_pass)          # ['normal_list']
print("valid task:", bool(fail_to_pass))      # True
