"""Runs in a separate container, so the agent cannot see or edit it."""
import importlib.util
import json
import pathlib
import sys

CODE = sys.argv[1] if len(sys.argv) > 1 else "/app/stats.py"
OUT = sys.argv[2] if len(sys.argv) > 2 else "/logs/verifier/reward.json"
CASES = {
    "fail_to_pass": [([], 0)],
    "pass_to_pass": [([2, 4], 3), ([5], 5), ([-1, 1], 0), ([1, 2], 1.5)],
}


def run():
    results = dict.fromkeys(CASES, 0)
    try:
        spec = importlib.util.spec_from_file_location("stats", CODE)
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
    except Exception:
        return results
    for group, cases in CASES.items():
        try:
            results[group] = int(all(module.average(x) == y for x, y in cases))
        except Exception:
            pass
    return results


results = run()
score = {"reward": int(all(results.values())), **results}
pathlib.Path(OUT).write_text(json.dumps(score))
print(score)
