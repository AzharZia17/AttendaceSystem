from sqlalchemy import Column, Integer, String, DateTime, Float, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from core.database import Base

class Attendance(Base):
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    date = Column(String) # YYYY-MM-DD
    time = Column(String) # HH:MM:SS
    status = Column(String, default="Present")
    confidence_score = Column(Float)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())

    student = relationship("Student", backref="attendance_records")
