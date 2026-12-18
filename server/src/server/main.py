"""Tabi Room's server: answers requests from the React app with lesson data."""
from fastapi import FastAPI

app = FastAPI()

@app.get("/lessons/1")
def get_lesson():
    return {"date": "2025-01-02", "topic": "ramen", "notes": [{"main": "Konichiwa", "correction": "Konnichiwa", "reason": "spelling"}, {"main": "Sayonnara", "correction": "Sayonara", "reason": "spelling"}]}