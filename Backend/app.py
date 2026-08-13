from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from llm import ask_llm
from read_notes import read_notes

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Question(BaseModel):
    question: str


@app.get("/")
def home():
    return {"message": "AskMyNotes Backend is working!"}


@app.post("/ask")
def ask_question(data: Question):

    notes = read_notes()

    prompt = f"""
You are AskMyNotes, an AI assistant.

Answer the user's question using the notes below.

NOTES:
{notes}

QUESTION:
{data.question}

Give a simple and clear answer.
"""

    answer = ask_llm(prompt)

    return {
        "answer": answer
    }