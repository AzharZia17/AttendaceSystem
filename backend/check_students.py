from core.database import SessionLocal
from models.student import Student

db = SessionLocal()
students = db.query(Student).all()
print(f"Total students found: {len(students)}")
for s in students:
    print(f"ID: {s.id}, Name: {s.name}, Student ID: {s.student_id}, Dept: {s.department}")
db.close()
