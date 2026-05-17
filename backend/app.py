from fastapi import FastAPI
from database import engine, Base
import models  # Important: ensures User model is registered

# Create all tables (including users)
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(title="VIZYON API")


@app.get("/")
def root():
    return {
        "message": "VIZYON Backend is running successfully!"
    }