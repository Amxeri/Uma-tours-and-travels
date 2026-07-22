from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app import models, schemas
import shutil
import uuid

router = APIRouter(
    prefix="/packages",
    tags=["Packages"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/", response_model=list[schemas.PackageResponse])
def get_packages(db: Session = Depends(get_db)):
    return db.query(models.Package).all()


@router.post("/", response_model=schemas.PackageResponse)
def create_package(
    package: schemas.PackageCreate,
    db: Session = Depends(get_db)
):
    new_package = models.Package(
        title=package.title,
        duration=package.duration,
        price=package.price,
        image=package.image,
        category=package.category,
        description=package.description,
    )

    db.add(new_package)
    db.commit()
    db.refresh(new_package)

    return new_package

@router.put("/{package_id}", response_model=schemas.PackageResponse)
def update_package(
    package_id: int,
    package: schemas.PackageCreate,
    db: Session = Depends(get_db)
):
    db_package = db.query(models.Package).filter(
        models.Package.id == package_id
    ).first()

    if not db_package:
        return {"message": "Package not found"}

    db_package.title = package.title
    db_package.duration = package.duration
    db_package.price = package.price
    db_package.image = package.image
    db_package.category = package.category
    db_package.description = package.description

    db.commit()
    db.refresh(db_package)

    return db_package
 
 
@router.delete("/{package_id}")
def delete_package(
    package_id: int,
    db: Session = Depends(get_db)
):
    db_package = db.query(models.Package).filter(
        models.Package.id == package_id
    ).first()

    if not db_package:
        return {"message": "Package not found"}

    db.delete(db_package)
    db.commit()

    return {"message": "Package deleted successfully"}
@router.post("/upload")
def upload_image(file: UploadFile = File(...)):
    filename = f"{uuid.uuid4()}_{file.filename}"

    with open(f"uploads/{filename}", "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {
        "image_url": f"http://127.0.0.1:8000/uploads/{filename}"
    }