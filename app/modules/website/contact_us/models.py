from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Text, DateTime
from app.database import Base
from datetime import datetime, timezone


class ContactUs(Base):
    __tablename__ = "contact_us"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    is_read = Column(Boolean, nullable=False,server_default='0')
    is_replied = Column(Text, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
