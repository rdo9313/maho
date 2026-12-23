"""Signs in for real, then asks the running server for the latest lesson. Run it from server/:

    uv run python -m server.check_sign_in
"""
from getpass import getpass

import httpx

from server.database import db


def ask_for_lesson(token):
    """Request the latest lesson, carrying this token, and return the server's response."""
    headers = {"Authorization": f"Bearer {token}"}
    return httpx.get("http://localhost:8000/lessons/latest", headers=headers)


if __name__ == "__main__":
    email = input("Email: ")
    password = getpass("Password (nothing shows as you type): ")
    answer = db.auth.sign_in_with_password({"email": email, "password": password})
    response = ask_for_lesson(answer.session.access_token)
    print(response.status_code, response.json())
