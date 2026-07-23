from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from app.database import engine
from app import models
from fastapi.staticfiles import StaticFiles
import os

from app.routers import auth, packages, bookings, messages

app = FastAPI()
os.makedirs("uploads", exist_ok=True)

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")
models.Base.metadata.create_all(bind=engine)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(packages.router)
app.include_router(bookings.router)
app.include_router(messages.router)
@app.get("/")
def root():
    return {"message": "API is running"}