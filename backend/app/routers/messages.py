from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app import models, schemas

router = APIRouter(
    prefix="/messages",
    tags=["Messages"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/", response_model=schemas.MessageResponse)
def create_message(
    message: schemas.MessageCreate,
    db: Session = Depends(get_db)
):
    new_message = models.Message(
        name=message.name,
        email=message.email,
        phone=message.phone,
        subject=message.subject,
        message=message.message,
    )

    db.add(new_message)
    db.commit()
    db.refresh(new_message)

    return new_message


@router.get("/", response_model=list[schemas.MessageResponse])
def get_messages(db: Session = Depends(get_db)):
    return db.query(models.Message).all()


@router.delete("/{message_id}")
def delete_message(
    message_id: int,
    db: Session = Depends(get_db)
):
    msg = (
        db.query(models.Message)
        .filter(models.Message.id == message_id)
        .first()
    )

    if not msg:
        return {"message": "Message not found"}

    db.delete(msg)
    db.commit()

    return {"message": "Deleted successfully"}