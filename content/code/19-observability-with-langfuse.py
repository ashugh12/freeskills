# Set LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY and LANGFUSE_BASE_URL
# to send traces. Without them the code still runs and sends nothing.
from langfuse import get_client, observe

@observe()
def retrieve(question):
    return ["Refunds take 5 days."]

@observe()
def answer(question):
    passages = retrieve(question)          # appears nested inside "answer"
    return f"{passages[0]} [1]"

print(answer("When do refunds arrive?"))   # Refunds take 5 days. [1]
get_client().flush()                       # send before the script exits
