"""Tabi Room's server: answers requests from the React app with lesson data."""
from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from server.auth import current_user
from server.database import db

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_headers=["Authorization"]
)

@app.get("/lessons/latest")
def get_lesson(user = Depends(current_user)):
    recent_lesson = db.table("lessons").select("*").order("started_at", desc=True).limit(1).execute()
    notes = db.table("notes").select("*").eq("lesson_id", recent_lesson.data[0]["id"]).execute()
    mistakes = db.table("mistakes").select("*").eq("lesson_id", recent_lesson.data[0]["id"]).execute()
    return {"title": recent_lesson.data[0]["title"], "situation": recent_lesson.data[0]["situation"], "started_at": recent_lesson.data[0]["started_at"], "notes": notes.data, "mistakes": mistakes.data}
