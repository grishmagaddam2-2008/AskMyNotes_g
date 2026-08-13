from pathlib import Path


def read_notes():
    notes_path = Path("../Notes/notes.txt")

    return notes_path.read_text(encoding="utf-8")