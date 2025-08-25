from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Optional
import jwt
from passlib.context import CryptContext
from pydantic import BaseModel
import os
from dotenv import load_dotenv

from database import SessionLocal, engine, Base
from models import User, Room, Booking, Experience, Breakfast, Order
from schemas import (
    UserCreate, UserLogin, UserResponse, 
    RoomCreate, RoomResponse, 
    BookingCreate, BookingResponse,
    ExperienceCreate, ExperienceResponse,
    BreakfastCreate, BreakfastResponse,
    OrderCreate, OrderResponse
)

# Load environment variables
load_dotenv()

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Royal Palace Hotel API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-here")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# Database dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Authentication functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user = db.query(User).filter(User.email == email).first()
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return user

# Authentication routes
@app.post("/auth/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create new user
    hashed_password = get_password_hash(user.password)
    db_user = User(
        email=user.email,
        full_name=user.full_name,
        hashed_password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.post("/auth/login")
def login(user_credentials: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == user_credentials.email).first()
    if not user or not verify_password(user_credentials.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/auth/me", response_model=UserResponse)
def get_current_user_info(current_user: User = Depends(get_current_user)):
    return current_user

# Room routes
@app.get("/rooms", response_model=List[RoomResponse])
def get_rooms(db: Session = Depends(get_db)):
    rooms = db.query(Room).all()
    return rooms

@app.get("/rooms/{room_id}", response_model=RoomResponse)
def get_room(room_id: int, db: Session = Depends(get_db)):
    room = db.query(Room).filter(Room.id == room_id).first()
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    return room

# Booking routes
@app.post("/bookings", response_model=BookingResponse)
def create_booking(
    booking: BookingCreate, 
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Check if room exists
    room = db.query(Room).filter(Room.id == booking.room_id).first()
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    
    # Check if room is available for the dates
    existing_booking = db.query(Booking).filter(
        Booking.room_id == booking.room_id,
        Booking.check_in_date < booking.check_out_date,
        Booking.check_out_date > booking.check_in_date
    ).first()
    
    if existing_booking:
        raise HTTPException(status_code=400, detail="Room not available for selected dates")
    
    db_booking = Booking(
        user_id=current_user.id,
        room_id=booking.room_id,
        check_in_date=booking.check_in_date,
        check_out_date=booking.check_out_date,
        guests=booking.guests,
        special_requests=booking.special_requests,
        total_price=booking.total_price
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

@app.get("/bookings", response_model=List[BookingResponse])
def get_user_bookings(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    bookings = db.query(Booking).filter(Booking.user_id == current_user.id).all()
    return bookings

@app.get("/bookings/{booking_id}", response_model=BookingResponse)
def get_booking(booking_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    booking = db.query(Booking).filter(Booking.id == booking_id, Booking.user_id == current_user.id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return booking

# Experience routes
@app.get("/experiences", response_model=List[ExperienceResponse])
def get_experiences(db: Session = Depends(get_db)):
    experiences = db.query(Experience).all()
    return experiences

@app.post("/experiences", response_model=ExperienceResponse)
def book_experience(
    experience: ExperienceCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    db_experience = Experience(
        user_id=current_user.id,
        experience_type=experience.experience_type,
        experience_name=experience.experience_name,
        date=experience.date,
        time=experience.time,
        guests=experience.guests,
        special_requests=experience.special_requests
    )
    db.add(db_experience)
    db.commit()
    db.refresh(db_experience)
    return db_experience

@app.get("/experiences/user", response_model=List[ExperienceResponse])
def get_user_experiences(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    experiences = db.query(Experience).filter(Experience.user_id == current_user.id).all()
    return experiences

# Breakfast routes
@app.get("/breakfast", response_model=List[BreakfastResponse])
def get_breakfast_menu(db: Session = Depends(get_db)):
    breakfast_items = db.query(Breakfast).all()
    return breakfast_items

@app.post("/breakfast/order", response_model=OrderResponse)
def order_breakfast(
    order: OrderCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    db_order = Order(
        user_id=current_user.id,
        item_name=order.item_name,
        quantity=order.quantity,
        special_requests=order.special_requests,
        delivery_date=order.delivery_date,
        delivery_time=order.delivery_time
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    return db_order

@app.get("/orders", response_model=List[OrderResponse])
def get_user_orders(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    orders = db.query(Order).filter(Order.user_id == current_user.id).all()
    return orders

# Admin routes
def get_current_admin(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user = db.query(User).filter(User.email == email).first()
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    if not user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    return user

# Admin - Get all users
@app.get("/admin/users", response_model=List[UserResponse])
def get_all_users(current_admin: User = Depends(get_current_admin), db: Session = Depends(get_db)):
    users = db.query(User).all()
    return users

# Admin - Update user status
@app.put("/admin/users/{user_id}/status")
def update_user_status(
    user_id: int, 
    status: bool, 
    current_admin: User = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.is_active = status
    db.commit()
    return {"message": "User status updated successfully"}

# Admin - Get all rooms
@app.get("/admin/rooms", response_model=List[RoomResponse])
def get_all_rooms(current_admin: User = Depends(get_current_admin), db: Session = Depends(get_db)):
    rooms = db.query(Room).all()
    return rooms

# Admin - Create room
@app.post("/admin/rooms", response_model=RoomResponse)
def create_room(
    room: RoomCreate, 
    current_admin: User = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    db_room = Room(**room.dict())
    db.add(db_room)
    db.commit()
    db.refresh(db_room)
    return db_room

# Admin - Update room
@app.put("/admin/rooms/{room_id}", response_model=RoomResponse)
def update_room(
    room_id: int, 
    room: RoomCreate, 
    current_admin: User = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    db_room = db.query(Room).filter(Room.id == room_id).first()
    if not db_room:
        raise HTTPException(status_code=404, detail="Room not found")
    
    for key, value in room.dict().items():
        setattr(db_room, key, value)
    
    db.commit()
    db.refresh(db_room)
    return db_room

# Admin - Delete room
@app.delete("/admin/rooms/{room_id}")
def delete_room(
    room_id: int, 
    current_admin: User = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    db_room = db.query(Room).filter(Room.id == room_id).first()
    if not db_room:
        raise HTTPException(status_code=404, detail="Room not found")
    
    db.delete(db_room)
    db.commit()
    return {"message": "Room deleted successfully"}

# Admin - Get all bookings
@app.get("/admin/bookings", response_model=List[BookingResponse])
def get_all_bookings(current_admin: User = Depends(get_current_admin), db: Session = Depends(get_db)):
    bookings = db.query(Booking).all()
    return bookings

# Admin - Update booking status
@app.put("/admin/bookings/{booking_id}/status")
def update_booking_status(
    booking_id: int, 
    status: str, 
    current_admin: User = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    booking.status = status
    db.commit()
    return {"message": "Booking status updated successfully"}

# Admin - Get all breakfast items
@app.get("/admin/breakfast", response_model=List[BreakfastResponse])
def get_all_breakfast(current_admin: User = Depends(get_current_admin), db: Session = Depends(get_db)):
    breakfast_items = db.query(Breakfast).all()
    return breakfast_items

# Admin - Create breakfast item
@app.post("/admin/breakfast", response_model=BreakfastResponse)
def create_breakfast_item(
    breakfast: BreakfastCreate, 
    current_admin: User = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    db_breakfast = Breakfast(**breakfast.dict())
    db.add(db_breakfast)
    db.commit()
    db.refresh(db_breakfast)
    return db_breakfast

# Admin - Update breakfast item
@app.put("/admin/breakfast/{item_id}", response_model=BreakfastResponse)
def update_breakfast_item(
    item_id: int, 
    breakfast: BreakfastCreate, 
    current_admin: User = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    db_breakfast = db.query(Breakfast).filter(Breakfast.id == item_id).first()
    if not db_breakfast:
        raise HTTPException(status_code=404, detail="Breakfast item not found")
    
    for key, value in breakfast.dict().items():
        setattr(db_breakfast, key, value)
    
    db.commit()
    db.refresh(db_breakfast)
    return db_breakfast

# Admin - Delete breakfast item
@app.delete("/admin/breakfast/{item_id}")
def delete_breakfast_item(
    item_id: int, 
    current_admin: User = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    db_breakfast = db.query(Breakfast).filter(Breakfast.id == item_id).first()
    if not db_breakfast:
        raise HTTPException(status_code=404, detail="Breakfast item not found")
    
    db.delete(db_breakfast)
    db.commit()
    return {"message": "Breakfast item deleted successfully"}

# Admin - Get all orders
@app.get("/admin/orders", response_model=List[OrderResponse])
def get_all_orders(current_admin: User = Depends(get_current_admin), db: Session = Depends(get_db)):
    orders = db.query(Order).all()
    return orders

# Admin - Update order status
@app.put("/admin/orders/{order_id}/status")
def update_order_status(
    order_id: int, 
    status: str, 
    current_admin: User = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    order.status = status
    db.commit()
    return {"message": "Order status updated successfully"}

# Admin - Get all experiences
@app.get("/admin/experiences", response_model=List[ExperienceResponse])
def get_all_experiences(current_admin: User = Depends(get_current_admin), db: Session = Depends(get_db)):
    experiences = db.query(Experience).all()
    return experiences

# Admin - Update experience status
@app.put("/admin/experiences/{experience_id}/status")
def update_experience_status(
    experience_id: int, 
    status: str, 
    current_admin: User = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    experience = db.query(Experience).filter(Experience.id == experience_id).first()
    if not experience:
        raise HTTPException(status_code=404, detail="Experience not found")
    
    experience.status = status
    db.commit()
    return {"message": "Experience status updated successfully"}

# Health check
@app.get("/health")
def health_check():
    return {"status": "healthy", "message": "Royal Palace Hotel API is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
