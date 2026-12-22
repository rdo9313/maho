"""Tabi Room's connection to Supabase. Other files import `db` from here."""
import os
import dotenv
from supabase import create_client

dotenv.load_dotenv()

db = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_SECRET_KEY")
)