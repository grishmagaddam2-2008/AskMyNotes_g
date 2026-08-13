# AskMyNotes

AskMyNotes is an AI-powered study assistant that answers questions using your study notes.

## Technologies Used

- HTML
- CSS
- JavaScript
- FastAPI
- Python
- Ollama
- Qwen 2.5 Coder

## Project Structure

AskMyNotes/
├── Backend/
├── FrontEnd/
└── Notes/

## How It Works

1. User enters a question.
2. Frontend sends the question to FastAPI.
3. Backend reads the notes.
4. Notes and the question are sent to Ollama.
5. Ollama generates an answer.
6. The answer is displayed on the frontend.

## How to Run

Start the backend:

python -m uvicorn app:app --reload

Then open the frontend using Live Server.