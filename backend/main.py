from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
# from core.config import settings

from core.database import engine, Base
from models import student, attendance, admin # Import models to register them

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart Attendance System", version="1.0.0")

# CORS
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to Smart Attendance System API"}

from api.api import router as api_router
from api.auth import router as auth_router

from fastapi.staticfiles import StaticFiles
import os

app.include_router(api_router, prefix="/api/v1")
app.include_router(auth_router, prefix="/api/v1/auth", tags=["auth"])

# Mount uploads directory to serve images
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

