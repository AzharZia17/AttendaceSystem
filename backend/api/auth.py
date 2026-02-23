from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import timedelta
import uuid
import datetime
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from core.database import get_db
from models.admin import Admin
from schemas.admin import AdminCreate, AdminLogin, AdminResponse, Token, PasswordResetRequest, PasswordResetConfirm
from core.security import get_password_hash, verify_password, create_access_token, ACCESS_TOKEN_EXPIRE_MINUTES

router = APIRouter()

def send_reset_email(to_email: str, reset_link: str):
    smtp_server = os.getenv("SMTP_SERVER", "smtp.gmail.com")
    smtp_port = int(os.getenv("SMTP_PORT", 587))
    smtp_user = os.getenv("SMTP_USER", "")
    smtp_password = os.getenv("SMTP_PASSWORD", "")
    from_email = os.getenv("FROM_EMAIL", smtp_user)

    if not smtp_user or not smtp_password:
        print("WARNING: SMTP credentials not configured. Email not sent.")
        print(f"Simulated email link: {reset_link}")
        return

    try:
        msg = MIMEMultipart()
        msg['From'] = from_email
        msg['To'] = to_email
        msg['Subject'] = "Smart Attendance System - Password Reset"

        body = f"Hello,\n\nWe received a request to reset your password for the Smart Attendance System admin panel. " \
               f"Please click the link below to reset your password:\n\n{reset_link}\n\n" \
               f"If you did not request this, please ignore this email.\n\nThanks,\nSmart Attendance System Team"
        
        msg.attach(MIMEText(body, 'plain'))

        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(smtp_user, smtp_password)
        server.send_message(msg)
        server.quit()
        print(f"Successfully sent reset email to {to_email}")
    except Exception as e:
        print(f"Failed to send email: {e}")

@router.post("/signup", response_model=AdminResponse, status_code=status.HTTP_201_CREATED)
def signup(admin_in: AdminCreate, db: Session = Depends(get_db)):
    admin = db.query(Admin).filter(Admin.email == admin_in.email).first()
    if admin:
        raise HTTPException(status_code=400, detail="The admin with this email already exists in the system.")
    
    hashed_password = get_password_hash(admin_in.password)
    db_admin = Admin(
        name=admin_in.name,
        email=admin_in.email,
        hashed_password=hashed_password
    )
    db.add(db_admin)
    db.commit()
    db.refresh(db_admin)
    return db_admin

@router.post("/login", response_model=Token)
def login(admin_in: AdminLogin, db: Session = Depends(get_db)):
    admin = db.query(Admin).filter(Admin.email == admin_in.email).first()
    if not admin or not verify_password(admin_in.password, admin.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": admin.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/forgot-password")
def forgot_password(request: PasswordResetRequest, db: Session = Depends(get_db)):
    admin = db.query(Admin).filter(Admin.email == request.email).first()
    if not admin:
        # We generally shouldn't reveal whether an email exists, but for ease of debugging:
        # raise HTTPException(status_code=404, detail="Admin not found")
        # Returning success anyway is safer for security
        return {"message": "If that email exists, a password reset link has been sent."}
    
    # Generate token
    reset_token = str(uuid.uuid4())
    admin.reset_token = reset_token
    admin.reset_token_expires = datetime.datetime.utcnow() + datetime.timedelta(hours=1)
    db.commit()
    
    reset_link = f"http://localhost:5173/reset-password?token={reset_token}"
    send_reset_email(admin.email, reset_link)
    
    return {"message": "If that email exists, a password reset link has been sent."}

@router.post("/reset-password")
def reset_password(request: PasswordResetConfirm, db: Session = Depends(get_db)):
    admin = db.query(Admin).filter(
        Admin.reset_token == request.token,
        Admin.reset_token_expires > datetime.datetime.utcnow()
    ).first()
    
    if not admin:
        raise HTTPException(status_code=400, detail="Invalid or expired reset token.")
    
    # Update password
    admin.hashed_password = get_password_hash(request.new_password)
    admin.reset_token = None
    admin.reset_token_expires = None
    db.commit()
    
    return {"message": "Password successfully reset."}
