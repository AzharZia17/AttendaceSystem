from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func
from core.database import Base

class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(String, unique=True, index=True)
    name = Column(String)
    department = Column(String)
    image_path = Column(String) # Path to the stored reference image
    created_at = Column(DateTime(timezone=True), server_default=func.now())
