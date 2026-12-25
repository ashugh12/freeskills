# Set LANGSMITH_TRACING=true and LANGSMITH_API_KEY to send traces.
# Without them the code still runs and sends nothing.
from langsmith import traceable

@traceable(run_type="tool")
def get_context(question):
    return "Refunds take 5 days."

@traceable
def assistant(question):
    return f"{get_context(question)} [1]"

# A tiny evaluation: run fixed examples and score each one.
examples = [("When do refunds arrive?", "5 days"),
            ("Can I pay by cheque?", "do not know")]
scores = [expected in assistant(q) for q, expected in examples]
print(f"{sum(scores)}/{len(scores)} passed")               # 1/2 passed
