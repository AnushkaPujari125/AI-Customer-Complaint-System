from fastapi import APIRouter
from pydantic import BaseModel

from app.langgraph.graph import graph

router = APIRouter()


class ChatRequest(BaseModel):
    message: str


@router.post("/chat")
def chat(request: ChatRequest):
    """
    Sends the user's message to the LangGraph workflow.
    """

    # Initial state
    state = {
        "user_input": request.message,
        "ai_response": {}
    }

    # Run LangGraph
    result = graph.invoke(state)

    # Return AI extracted data
    return result["ai_response"]