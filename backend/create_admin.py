from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
from models import User
from passlib.context import CryptContext
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Create database tables
Base.metadata.create_all(bind=engine)

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password):
    return pwd_context.hash(password)

def create_admin_user():
    db = SessionLocal()
    
    # Check if admin user already exists
    admin_user = db.query(User).filter(User.email == "admin@royalpalace.com").first()
    if admin_user:
        print("Admin user already exists!")
        return
    
    # Create admin user
    admin_user = User(
        email="admin@royalpalace.com",
        full_name="Admin User",
        hashed_password=get_password_hash("admin123"),
        is_active=True,
        is_admin=True
    )
    
    db.add(admin_user)
    db.commit()
    db.close()
    
    print("Admin user created successfully!")
    print("Email: admin@royalpalace.com")
    print("Password: admin123")

if __name__ == "__main__":
    create_admin_user()
