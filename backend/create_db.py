import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT
import os
from dotenv import load_dotenv

load_dotenv()

user = os.getenv("POSTGRES_USER", "postgres")
password = os.getenv("POSTGRES_PASSWORD", "password")
server = os.getenv("POSTGRES_SERVER", "localhost")
db_name = os.getenv("POSTGRES_DB", "attendance_db")

def create_database():
    try:
        # Connect to default 'postgres' database
        con = psycopg2.connect(
            dbname="postgres",
            user=user,
            password=password,
            host=server
        )
        con.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cur = con.cursor()
        
        # Check if database exists
        cur.execute(f"SELECT 1 FROM pg_catalog.pg_database WHERE datname = '{db_name}'")
        exists = cur.fetchone()
        
        if not exists:
            print(f"Database '{db_name}' does not exist. Creating...")
            cur.execute(f"CREATE DATABASE {db_name}")
            print(f"SUCCESS: Database '{db_name}' created successfully.")
        else:
            print(f"INFO: Database '{db_name}' already exists.")
            
        cur.close()
        con.close()
        return True
        
    except Exception as e:
        msg = f"FAILURE: An error occurred: {e}"
        print(msg)
        with open("db_log.txt", "w") as f:
            f.write(msg)
        return False

if __name__ == "__main__":
    if create_database():
        with open("db_log.txt", "w") as f:
            f.write("SUCCESS")
