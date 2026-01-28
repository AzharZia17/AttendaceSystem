from core.database import engine, Base
from models import student, attendance
import sys

def init_db():
    try:
        print("Creating tables...")
        Base.metadata.create_all(bind=engine)
        print("SUCCESS: Tables created successfully.")
    except Exception as e:
        print(f"FAILURE: {e}")
        sys.exit(1)

if __name__ == "__main__":
    init_db()
