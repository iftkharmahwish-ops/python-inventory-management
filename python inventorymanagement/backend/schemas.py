from pydantic import BaseModel

class ProductCreate(BaseModel):
    name: str
    quantity: int
    price: int

class ProductOut(ProductCreate):
    id: int

    class Config:
        from_attributes = True