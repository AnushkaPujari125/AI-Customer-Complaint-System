from langgraph.graph import StateGraph, END

from app.langgraph.state import ComplaintState
from app.langgraph.nodes import complaint_extractor


builder = StateGraph(ComplaintState)

builder.add_node("extract", complaint_extractor)

builder.set_entry_point("extract")

builder.add_edge("extract", END)

graph = builder.compile()