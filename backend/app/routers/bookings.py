from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app import models, schemas

router = APIRouter(
    prefix="/bookings",
    tags=["Bookings"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/", response_model=schemas.BookingResponse)
def create_booking(
    booking: schemas.BookingCreate,
    db: Session = Depends(get_db)
):
    new_booking = models.Booking(
        customer_name=booking.customer_name,
        email=booking.email,
        phone=booking.phone,
        package_name=booking.package_name,
        travelers=booking.travelers,
        travel_date=booking.travel_date,
    )

    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)

    return new_booking


@router.get("/", response_model=list[schemas.BookingResponse])
def get_bookings(db: Session = Depends(get_db)):
    return db.query(models.Booking).all()
@router.put("/{booking_id}/{status}")
def update_booking_status(
    booking_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    booking = (
        db.query(models.Booking)
        .filter(models.Booking.id == booking_id)
        .first()
    )

    if not booking:
        return {"message": "Booking not found"}

    booking.status = status

    db.commit()
    db.refresh(booking)

    return booking