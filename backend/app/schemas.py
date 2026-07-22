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