from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from auth import register_user, login_user
from database import supabase

app = FastAPI(title="VIZYON - Turkey Higher Studies")

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],           # For development - change later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ====================== MODELS ======================
class AuthRequest(BaseModel):
    email: str
    password: str

class UserProfile(BaseModel):
    gpa: float
    budget: int
    preferred_city: Optional[str] = None
    interests: List[str] = []
    current_study: str
    preferred_program: Optional[str] = None

# Dependency to get current user from token
async def get_current_user(token: str):
    try:
        user = supabase.auth.get_user(token)
        return user.user
    except:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

# ====================== ROUTES ======================
@app.get("/")
def home():
    return {"message": "VIZYON Backend is Running 🚀"}

@app.post("/register")
def register(data: AuthRequest):
    try:
        register_user(data.email, data.password)
        return {"message": "Registration successful. Please verify your email.", "email": data.email}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/login")
def login(data: AuthRequest):
    try:
        result = login_user(data.email, data.password)
        if not result.session:
            raise HTTPException(status_code=401, detail="Invalid credentials")
        
        return {
            "message": "Login successful",
            "access_token": result.session.access_token,
            "email": data.email
        }
    except Exception as e:
        raise HTTPException(status_code=401, detail=str(e))

# ====================== PUBLIC DATA ======================
@app.get("/universities")
def get_universities(limit: int = 50):
    response = supabase.table("universities").select("*").limit(limit).execute()
    return {"data": response.data, "count": len(response.data)}

@app.get("/programs")
def get_programs(limit: int = 50):
    response = supabase.table("programs").select("*").limit(limit).execute()
    return {"data": response.data, "count": len(response.data)}

@app.get("/scholarships")
def get_scholarships(limit: int = 30):
    response = supabase.table("scholarships").select("*").limit(limit).execute()
    return {"data": response.data, "count": len(response.data)}

# ====================== PROTECTED ROUTES ======================
@app.post("/profile")
def save_profile(profile: UserProfile, token: str):
    try:
        user = supabase.auth.get_user(token)
        user_id = user.user.id

        data = {
            "user_id": user_id,
            **profile.dict()
        }
        
        response = supabase.table("user_profiles").upsert(data).execute()
        return {"message": "Profile saved successfully", "profile": response.data}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/profile")
def get_profile(token: str):
    try:
        user = supabase.auth.get_user(token)
        user_id = user.user.id
        
        response = supabase.table("user_profiles").select("*").eq("user_id", user_id).execute()
        return response.data[0] if response.data else {"message": "No profile found"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))