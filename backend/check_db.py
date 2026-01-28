import psycopg2
import os
from dotenv import load_dotenv

load_dotenv()

user = os.getenv("POSTGRES_USER", "postgres")
password = os.getenv("POSTGRES_PASSWORD", "password")
server = os.getenv("POSTGRES_SERVER", "localhost")
db = os.getenv("POSTGRES_DB", "attendance_db")

print(f"Attempting to connect to {db} on {server} as {user}...")

try:
    conn = psycopg2.connect(
        dbname=db,
        user=user,
        password=password,
        host=server
    )
    print("SUCCESS: Connection established.")
    conn.close()
except psycopg2.OperationalError as e:
    print(f"FAILURE: Could not connect to database '{db}'.")
    print(f"ERROR DETAILS: {e}")
    # Check if we can connect to 'postgres' db to create the new one
    try:
        print("Attempting to connect to 'postgres' database to check server status...")
        conn = psycopg2.connect(
            dbname="postgres",
            user=user,
            password=password,
            host=server
        )
        print("SUCCESS: Connected to 'postgres' database. Server is running.")
        conn.close()
    except Exception as e2:
        print("CRITICAL: Could not connect to 'postgres' database either.")
        print(f"ERROR DETAILS: {e2}")
