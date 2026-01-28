from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class StudentBase(BaseModel):
    name: str
    student_id: str
    department: str

class StudentCreate(StudentBase):
    pass

class Student(StudentBase):
    id: int
    image_path: Optional[str] = None
    created_at: datetime

    class Config:
        orm_mode = True

class AttendanceBase(BaseModel):
    student_id: int
    date: str
    time: str
    status: str
    confidence_score: float

class AttendanceCreate(AttendanceBase):
    pass

class Attendance(AttendanceBase):
    id: int
    timestamp: datetime

    class Config:
        orm_mode = True
