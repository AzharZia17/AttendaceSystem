from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import timedelta
import secrets
import base64
import datetime
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from core.database import get_db
from models.admin import Admin
from schemas.admin import AdminCreate, AdminLogin, AdminResponse, Token, PasswordResetRequest, PasswordResetConfirm, ChangePasswordRequest
from core.security import get_password_hash, verify_password, create_access_token, ACCESS_TOKEN_EXPIRE_MINUTES, get_current_admin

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

        # Plaintext Fallback
        body_plain = f"Hello,\n\nWe received a request to reset your password for the Smart Attendance System admin panel. " \
                     f"Please click the link below to reset your password:\n\n{reset_link}\n\n" \
                     f"This link will expire in 30 minutes for security reasons.\n\n" \
                     f"If you did not request this, please ignore this email.\n\nThanks,\nSmart Attendance System Team"

        # Modern HTML Email Template (Gmail Compatible - Inline CSS)
        body_html = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Reset Your Password</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f6f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #333333; -webkit-font-smoothing: antialiased;">
            <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f4f6f9; padding: 40px 20px;">
                <tr>
                    <td align="center">
                        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); overflow: hidden;">
                            <!-- Header / Logo -->
                            <tr>
                                <td align="center" style="padding: 40px 0 20px 0; background-color: #ffffff;">
                                    <h2 style="margin: 0; color: #10B981; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">Smart Attendance</h2>
                                </td>
                            </tr>
                            <!-- Main Content -->
                            <tr>
                                <td style="padding: 20px 40px 40px 40px;">
                                    <h1 style="margin: 0 0 20px 0; font-size: 24px; font-weight: 700; color: #111827; text-align: center;">Reset Your Password</h1>
                                    <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 24px; color: #4B5563; text-align: center;">
                                        We received a request to reset the password for your Admin account. Click the button below to choose a new secure password.
                                    </p>
                                    
                                    <!-- CTA Button -->
                                    <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                        <tr>
                                            <td align="center" style="padding: 10px 0 30px 0;">
                                                <a href="{reset_link}" target="_blank" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%); background-color: #2563EB; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: 600; font-size: 16px; text-align: center;">Reset Password</a>
                                            </td>
                                        </tr>
                                    </table>
                                    
                                    <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 20px; color: #6B7280; text-align: center; font-weight: 500;">
                                        ⏳ This link will expire in 30 minutes for security reasons.
                                    </p>
                                    
                                    <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 30px 0;" />
                                    
                                    <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 20px; color: #6B7280;">
                                        If the button doesn't work, copy and paste this text into your browser:
                                    </p>
                                    <p style="margin: 0 0 24px 0; font-size: 13px; line-height: 18px; color: #3B82F6; word-break: break-all;">
                                        <a href="{reset_link}" style="color: #3B82F6; text-decoration: underline;">{reset_link}</a>
                                    </p>
                                    
                                    <p style="margin: 0; font-size: 14px; line-height: 20px; color: #9CA3AF;">
                                        If you did not request a password reset, you can safely ignore this email. Your password will remain unchanged.
                                    </p>
                                </td>
                            </tr>
                            <!-- Footer -->
                            <tr>
                                <td style="padding: 24px 40px; background-color: #F9FAFB; text-align: center; border-top: 1px solid #E5E7EB;">
                                    <p style="margin: 0; font-size: 12px; line-height: 18px; color: #9CA3AF;">
                                        &copy; {datetime.datetime.now().year} Al Gousia Foods. All rights reserved.<br>
                                        Smart Attendance System
                                    </p>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </body>
        </html>
        """
        
        # Attach both plain text and HTML versions
        msg.attach(MIMEText(body_plain, 'plain'))
        msg.attach(MIMEText(body_html, 'html'))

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
        return {"message": "If that email exists, a password reset link has been sent."}
    
    # Generate secure random token
    raw_token = secrets.token_urlsafe(32)
    
    # Store bcrypt hash of the token in the database for security
    admin.reset_token = get_password_hash(raw_token)
    admin.reset_token_expires = datetime.datetime.utcnow() + datetime.timedelta(minutes=30)
    db.commit()
    
    # Create compound token: base64(email:raw_token)
    # This allows us to look up the user by email during reset without storing the plain token
    compound_string = f"{admin.email}:{raw_token}"
    encoded_token = base64.urlsafe_b64encode(compound_string.encode()).decode()
    
    reset_link = f"http://localhost:5173/reset-password?token={encoded_token}"
    send_reset_email(admin.email, reset_link)
    
    return {"message": "If that email exists, a password reset link has been sent."}

@router.post("/reset-password")
def reset_password(request: PasswordResetConfirm, db: Session = Depends(get_db)):
    try:
        # Decode the compound token
        decoded_bytes = base64.urlsafe_b64decode(request.token.encode())
        decoded_string = decoded_bytes.decode()
        email, raw_token = decoded_string.split(":", 1)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid or malformed reset token.")
        
    admin = db.query(Admin).filter(Admin.email == email).first()
    
    if not admin or not admin.reset_token:
        raise HTTPException(status_code=400, detail="Invalid reset token.")
        
    # Strictly enforce 30-minute expiry
    if admin.reset_token_expires < datetime.datetime.utcnow():
        # Clean up expired token
        admin.reset_token = None
        admin.reset_token_expires = None
        db.commit()
        raise HTTPException(status_code=400, detail="This password reset link has expired. Please request a new password reset.")
        
    # Verify the hash
    if not verify_password(raw_token, admin.reset_token):
        raise HTTPException(status_code=400, detail="Invalid reset token.")
    
    # Update password
    admin.hashed_password = get_password_hash(request.new_password)
    admin.reset_token = None
    admin.reset_token_expires = None
    db.commit()
    
    return {"message": "Password successfully reset."}

@router.post("/change-password")
def change_password(
    request: ChangePasswordRequest,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    # Verify current password
    if not verify_password(request.current_password, current_admin.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect current password"
        )
    
    # Update password
    current_admin.hashed_password = get_password_hash(request.new_password)
    db.commit()
    
    return {"message": "Password updated successfully"}
