from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, Form
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from typing import List
from core.database import get_db
from models.student import Student
from models.attendance import Attendance
from schemas.schemas import StudentCreate, Student as StudentSchema, Attendance as AttendanceSchema
from services.recognition import recognition_service
import shutil
import os
from datetime import datetime

router = APIRouter()

# Student Endpoints
@router.post("/students/", response_model=StudentSchema)
def create_student(
    name: str = Form(...), 
    student_id: str = Form(...), 
    department: str = Form(...), 
    file: UploadFile = File(...), 
    db: Session = Depends(get_db)
):
    # Save Image
    try:
        os.makedirs("uploads/students", exist_ok=True)
        file_path = f"uploads/students/{student_id}_{file.filename}"
        
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        db_student = Student(
            name=name, 
            student_id=student_id, 
            department=department, 
            image_path=file_path
        )
        db.add(db_student)
        db.commit()
        db.refresh(db_student)
        return db_student
        
    except IntegrityError:
        db.rollback()
        # We need to define file_path before we can check if it exists, 
        # but if the error happened before file_path was defined, we handle that.
        if 'file_path' in locals() and os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=400, detail="Student ID already exists")
        
    except Exception as e:
        db.rollback()
        import traceback
        traceback.print_exc()
        if 'file_path' in locals() and os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@router.get("/students/", response_model=List[StudentSchema])
def read_students(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    students = db.query(Student).offset(skip).limit(limit).all()
    return students

@router.delete("/students/{student_id}")
def delete_student(student_id: str, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.student_id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Delete image file
    if student.image_path and os.path.exists(student.image_path):
        try:
            os.remove(student.image_path)
        except OSError:
            pass # Log error in real app

    db.delete(student)
    db.commit()
    return {"status": "success", "message": "Student deleted successfully"}

# Attendance Endpoints
@router.post("/attendance/mark")
def mark_attendance(file: UploadFile = File(...), db: Session = Depends(get_db)):
    # 1. Receive Image
    # 2. Recognize Face
    # 3. Mark Attendance
    
    # In a real app, read image bytes
    # image_bytes = await file.read()
    
    result = recognition_service.recognize_face(None)
    
    if result["match"]:
        # Find student
        student = db.query(Student).filter(Student.id == result["student_id"]).first()
        if not student:
            # Fallback if dummy ID doesn't exist in DB (for demo purposes, create one or error)
             return {"status": "error", "message": "Student not found (even though recognized)"}

        # Check if already marked today? (Optional)
        
        new_attendance = Attendance(
            student_id=student.id,
            date=datetime.now().strftime("%Y-%m-%d"),
            time=datetime.now().strftime("%H:%M:%S"),
            status="Present",
            confidence_score=result["confidence"]
        )
        db.add(new_attendance)
        db.commit()
        db.refresh(new_attendance)
        
        return {
            "status": "success",
            "student": student.name,
            "time": new_attendance.time,
            "confidence": new_attendance.confidence_score
        }
    else:
        return {"status": "failed", "message": "Face not recognized"}

@router.get("/attendance/", response_model=List[AttendanceSchema])
def read_attendance(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    attendance = db.query(Attendance).offset(skip).limit(limit).all()
    return attendance
