from typing import TypedDict


class ComplaintState(TypedDict):
    """
    State shared between LangGraph nodes.
    """

    user_input: str
    ai_response: dict