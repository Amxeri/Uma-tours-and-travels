from pydantic import BaseModel


class PackageBase(BaseModel):
    title: str
    duration: str
    price: str
    image: str
    category: str
    description: str


class PackageCreate(PackageBase):
    pass


class PackageResponse(PackageBase):
    id: int

    class Config:
        from_attributes = True

class AdminLogin(BaseModel):
    username: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str        
class BookingBase(BaseModel):
    customer_name: str
    email: str
    phone: str
    package_name: str
    travelers: int
    travel_date: str


class BookingCreate(BookingBase):
    pass


class BookingResponse(BookingBase):
    id: int
    status: str

    class Config:
        from_attributes = True    
class MessageBase(BaseModel):
    name: str
    email: str
    phone: str
    subject: str
    message: str


class MessageCreate(MessageBase):
    pass


class MessageResponse(MessageBase):
    id: int
    status: str

    class Config:
        from_attributes = True        