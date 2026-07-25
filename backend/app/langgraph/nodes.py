import json

from app.langgraph.state import ComplaintState
from app.services.groq_service import ask_groq


def complaint_extractor(state: ComplaintState):
    prompt = f"""
You are an AI Pharmaceutical Quality Management (QMS) Complaint Assistant.

Your job is to extract customer complaint information from the user's message
and perform an initial AI risk assessment.

Instructions:

1. Extract all available complaint details.
2. If a field is not available, return an empty string ("").
3. Determine the severity using your reasoning:
   - Minor
   - Major
   - Critical
4. Determine the priority:
   - Low
   - Medium
   - High
5. Suggest an appropriate recommendation.
6. Return ONLY valid JSON.
7. Do NOT use markdown.
8. Do NOT use ```json.
9. Do NOT write explanations.
10. Return exactly the JSON structure given below.

User Complaint:

{state["user_input"]}

Return this exact JSON format:

{{
    "complaint_source": "",
    "customer_name": "",
    "product_name": "",
    "product_strength": "",
    "batch_number": "",
    "manufacturing_date": "",
    "expiry_date": "",
    "quantity_affected": "",
    "complaint_type": "",
    "complaint_date": "",
    "description": "",
    "severity": "",
    "priority": "",
    "recommendation": ""
}}
"""

    response = ask_groq(prompt)

    # Remove markdown code blocks if present
    response = (
        response.replace("```json", "")
        .replace("```", "")
        .strip()
    )

    state["ai_response"] = json.loads(response)

    return state