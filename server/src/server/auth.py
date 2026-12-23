"""Works out who sent a request, by checking the sign-in token that came with it."""
from fastapi import Header, HTTPException
from supabase import AuthApiError

from server.database import db


def user_for_token(token):
    """Return the Supabase user this token belongs to, or None if the token isn't valid."""
    if not token:
        return None
    # try/except catches the error Supabase raises when it refuses a token.
    try:
        user = db.auth.get_user(token)
        return user.user
    except AuthApiError:
        return None


def current_user(authorization: str | None = Header(default=None)):
    if authorization is None:
        raise HTTPException(status_code=401, detail="I don't know who you are, please try again")
    token = authorization.removeprefix("Bearer ")
    user = user_for_token(token)
    if user is None:
        raise HTTPException(status_code=401, detail="User can not be found")
    return user