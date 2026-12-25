# A tiny shell agent. The "model" is scripted, but the loop is real.
import subprocess
import sys

script = ["echo looking around", f"{sys.executable} -c 'print(6 * 7)'", "echo DONE"]

def model(step):
    return script[step]

def run(max_steps=5):
    for step in range(max_steps):
        command = model(step)
        result = subprocess.run(command, shell=True, text=True, timeout=10,
                                capture_output=True)
        output = result.stdout.strip()
        print(f"$ step {step + 1}: {output}")
        if output == "DONE" and result.returncode == 0:
            return "finished"
    return "step limit reached"

print(run())
