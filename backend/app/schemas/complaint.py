from pydantic import BaseModel


class ComplaintCreate(BaseModel):
    complaint_source: str
    customer_name: str

    product_name: str
    product_strength: str
    batch_number: str

    manufacturing_date: str
    expiry_date: str

    quantity_affected: str

    complaint_type: str
    complaint_date: str

    description: str

    severity: str
    priority: str

    recommendation: str


class ComplaintResponse(ComplaintCreate):
    id: int

    class Config:
        from_attributes = True