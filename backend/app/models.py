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

class Admin(Base):
    __tablename__ = "admins"

    id = Column(Integer, primary_key=True, index=True)

    username = Column(String, unique=True, nullable=False)

    password = Column(String, nullable=False)

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)

    customer_name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    phone = Column(String, nullable=False)

    package_name = Column(String, nullable=False)

    travelers = Column(Integer, nullable=False)

    travel_date = Column(String, nullable=False)

    status = Column(String, default="Pending")
class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    email = Column(String, nullable=False)

    phone = Column(String, nullable=False)

    subject = Column(String, nullable=False)

    message = Column(String, nullable=False)

    status = Column(String, default="Unread")    