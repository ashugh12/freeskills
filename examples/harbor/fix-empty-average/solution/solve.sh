#!/bin/bash
cat > /app/stats.py <<'PY'
def average(numbers):
    return sum(numbers) / len(numbers) if numbers else 0
PY
