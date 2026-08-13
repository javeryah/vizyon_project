import profile

from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

from auth import register_user, login_user
from database import supabase

app = FastAPI(title="VIZYON - Turkey Higher Studies")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ======================================================
# MODELS
# ======================================================

class AuthRequest(BaseModel):
    email: str
    password: str


# Match exactly what the frontend sends
class UserProfile(BaseModel):
    full_name: str
    country: str
    education_level: str

    gpa: float

    sat: Optional[int] = None

    language: Optional[str] = None
    language_score: Optional[str] = None

    budget: str

    interests: List[str] = []

    preferred_program: str

    current_study: str


# ======================================================
# AUTH
# ======================================================

async def get_current_user(
    authorization: str = Header(...)
):
    try:
        print("Authorization Header:", authorization)

        token = authorization.replace("Bearer ", "")
        user = supabase.auth.get_user(token)

        print("User:", user)

        return user.user

    except Exception as e:
        print(e)
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )


# ======================================================
# ROUTES
# ======================================================

@app.get("/")
def home():
    return {"message": "VIZYON Backend is Running 🚀"}


@app.post("/register")
def register(data: AuthRequest):
    try:
        register_user(data.email, data.password)

        return {
            "message": "Registration successful. Please verify your email.",
            "email": data.email
        }

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/login")
def login(data: AuthRequest):
    try:
        result = login_user(data.email, data.password)

        if not result.session:
            raise HTTPException(
                status_code=401,
                detail="Invalid credentials"
            )

        return {
            "message": "Login successful",
            "access_token": result.session.access_token,
            "email": data.email
        }

    except Exception as e:
        raise HTTPException(status_code=401, detail=str(e))


# ======================================================
# PUBLIC DATA
# ======================================================

@app.get("/universities")
def get_universities(limit: int = 50):
    response = (
        supabase
        .table("universities")
        .select("*")
        .limit(limit)
        .execute()
    )

    return {
        "data": response.data,
        "count": len(response.data)
    }


@app.get("/programs")
def get_programs(limit: int = 50):
    response = (
        supabase
        .table("programs")
        .select("*")
        .limit(limit)
        .execute()
    )

    return {
        "data": response.data,
        "count": len(response.data)
    }


@app.get("/scholarships")
def get_scholarships(limit: int = 30):
    response = (
        supabase
        .table("scholarships")
        .select("*")
        .limit(limit)
        .execute()
    )

    return {
        "data": response.data,
        "count": len(response.data)
    }


# ======================================================
# PROFILE
# ======================================================
@app.post("/profile")
def save_profile(
    profile: UserProfile,
    user=Depends(get_current_user)
):
    try:
        print("========== PROFILE RECEIVED ==========")
        print("\n\n")
        print("##################################################")
        print("############ PROFILE REQUEST START ##############")
        print("##################################################")
        print("USER ID:", user.id)
        print("PROFILE:", profile.model_dump())
        print("##################################################")

        data = {
            "user_id": user.id,

            "full_name": profile.full_name,
            "country": profile.country,
            "education_level": profile.education_level,

            "gpa": profile.gpa,
            "sat": profile.sat,
            "language": profile.language,
            "language_score": profile.language_score,
            "budget": profile.budget,

            # City later
            "preferred_city": None,

            "preferred_program": profile.preferred_program,
            "current_study": profile.current_study,
            "interests": profile.interests,
        }

        print("========== DATA GOING TO SUPABASE ==========")
        print(data)

        response = (
            supabase
            .table("user_profiles")
            .update(data)
            .eq("user_id", user.id)
            .execute()
        )

        print("========== SUPABASE RESPONSE ==========")
        print(response.data)

        return {
            "message": "Profile saved successfully",
            "profile": response.data
        }

    except Exception as e:
        print("========== PROFILE ERROR ==========")
        print(repr(e))

        raise HTTPException(
            status_code=400,
            detail=str(e)
        )