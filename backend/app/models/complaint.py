from sqlalchemy import Column, Integer, String, Text, TIMESTAMP, text

from app.database.database import Base


class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    complaint_source = Column(String(255))
    customer_name = Column(String(255))

    product_name = Column(String(255))
    product_strength = Column(String(100))
    batch_number = Column(String(100))

    manufacturing_date = Column(String(50))
    expiry_date = Column(String(50))

    quantity_affected = Column(String(100))

    complaint_type = Column(String(255))
    complaint_date = Column(String(50))

    description = Column(Text)

    severity = Column(String(100))
    priority = Column(String(100))

    recommendation = Column(Text)

    created_at = Column(
        TIMESTAMP,
        server_default=text("CURRENT_TIMESTAMP")
    )