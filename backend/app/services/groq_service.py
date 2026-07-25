import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq

# Load environment variables
load_dotenv()

# Read values from .env
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
MODEL_NAME = os.getenv("MODEL_NAME")


# Create the Groq LLM
llm = ChatGroq(
    groq_api_key=GROQ_API_KEY,
    model_name=MODEL_NAME,
    temperature=0
)


def ask_groq(prompt: str):
    """
    Sends a prompt to Groq and returns the AI response.
    """

    response = llm.invoke(prompt)

    return response.content