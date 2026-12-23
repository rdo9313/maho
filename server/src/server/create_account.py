"""Creates one Tabi Room account in Supabase Auth. Run it once per person, from server/:

    uv run python -m server.create_account
"""
from getpass import getpass

from server.database import db


def create_account(email, password, role):
    """Create the account in Supabase Auth and return its user."""
    user = db.auth.admin.create_user({"email": email, "password": password, "email_confirm": True, "app_metadata": {"role": role}})
    return user.user


if __name__ == "__main__":
    email = input("Email: ")
    role = input("Role (tutor or student): ")
    if role not in ("tutor", "student"):
        raise SystemExit("The role must be tutor or student.")
    password = getpass("Password (nothing shows as you type): ")
    user = create_account(email, password, role)
    print("Created", user.email, "with", user.app_metadata)
