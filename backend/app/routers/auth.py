from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app import models
from app.security import (
    hash_password,
    verify_password,
    create_access_token,
)
from app.schemas import AdminLogin, Token


router = APIRouter(prefix="/auth", tags=["Authentication"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/register")
def register(admin: AdminLogin, db: Session = Depends(get_db)):
    existing = (
        db.query(models.Admin)
        .filter(models.Admin.username == admin.username)
        .first()
    )

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Username already exists",
        )

    new_admin = models.Admin(
        username=admin.username,
        password=hash_password(admin.password),
    )

    db.add(new_admin)
    db.commit()

    return {"message": "Admin created successfully"}

@router.post("/login", response_model=Token)
def login(admin: AdminLogin, db: Session = Depends(get_db)):
    db_admin = (
        db.query(models.Admin)
        .filter(models.Admin.username == admin.username)
        .first()
    )

    if not db_admin:
        raise HTTPException(
            status_code=401,
            detail="Invalid username or password",
        )

    if not verify_password(admin.password, db_admin.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid username or password",
        )

    token = create_access_token(
        {"sub": db_admin.username}
    )

    return {
        "access_token": token,
        "token_type": "bearer",
    }