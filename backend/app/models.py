from sqlalchemy import Column, Integer, String
from app.database import Base


class Package(Base):
    __tablename__ = "packages"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)

    duration = Column(String, nullable=False)

    price = Column(String, nullable=False)

    image = Column(String, nullable=False)

    category = Column(String, nullable=False)

    description = Column(String, nullable=True)