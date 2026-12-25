from operator import add
from typing import Annotated, TypedDict
from langgraph.graph import END, START, StateGraph

class State(TypedDict):
    attempts: int
    log: Annotated[list[str], add]         # reducer: append, don't replace

def draft(state: State):
    n = state["attempts"] + 1
    return {"attempts": n, "log": [f"draft {n}"]}

def review(state: State):
    return {"log": ["approved" if state["attempts"] >= 2 else "rejected"]}

def route(state: State):
    return END if state["log"][-1] == "approved" else "draft"

graph = StateGraph(State)
graph.add_node("draft", draft)
graph.add_node("review", review)
graph.add_edge(START, "draft")
graph.add_edge("draft", "review")
graph.add_conditional_edges("review", route, ["draft", END])

print(graph.compile().invoke({"attempts": 0, "log": []})["log"])
# ['draft 1', 'rejected', 'draft 2', 'approved']
