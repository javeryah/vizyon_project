from supabase import create_client
from dotenv import load_dotenv
import os

# Load .env file from backend folder
load_dotenv(dotenv_path=".env")

# Read values from .env
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

# Safety check (important for debugging)
if not SUPABASE_URL or not SUPABASE_KEY:
    raise Exception("❌ SUPABASE_URL or SUPABASE_KEY is missing in .env file")

# Create Supabase client
supabase = create_client(SUPABASE_URL, SUPABASE_KEY)