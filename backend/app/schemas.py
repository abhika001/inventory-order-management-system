from pydantic import BaseModel, Field, EmailStr

class ProductCreate(BaseModel):
    name: str
    sku: str
    price: float = Field(gt=0)
    quantity: int = Field(ge=0)

class ProductOut(ProductCreate):
    id: int

    class Config:
        from_attributes = True


class CustomerCreate(BaseModel):
    full_name: str
    email: EmailStr
    phone: str

class CustomerOut(CustomerCreate):
    id: int

    class Config:
        from_attributes = True

class OrderCreate(BaseModel):
    customer_id: int
    product_id: int
    quantity: int = Field(gt=0)


class OrderOut(OrderCreate):
    id: int
    total_amount: float

    class Config:
        from_attributes = True