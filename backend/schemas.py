from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: str

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Room schemas
class RoomBase(BaseModel):
    name: str
    type: str
    description: Optional[str] = None
    size: Optional[str] = None
    capacity: Optional[int] = None
    price_per_night: Optional[float] = None
    amenities: Optional[str] = None
    features: Optional[str] = None
    image_url: Optional[str] = None

class RoomCreate(RoomBase):
    pass

class RoomResponse(RoomBase):
    id: int
    is_available: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Booking schemas
class BookingBase(BaseModel):
    room_id: int
    check_in_date: datetime
    check_out_date: datetime
    guests: int
    special_requests: Optional[str] = None
    total_price: float

class BookingCreate(BookingBase):
    pass

class BookingResponse(BookingBase):
    id: int
    user_id: int
    status: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Experience schemas
class ExperienceBase(BaseModel):
    experience_type: str
    experience_name: str
    date: datetime
    time: Optional[str] = None
    guests: int = 1
    special_requests: Optional[str] = None

class ExperienceCreate(ExperienceBase):
    pass

class ExperienceResponse(ExperienceBase):
    id: int
    user_id: int
    status: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Breakfast schemas
class BreakfastBase(BaseModel):
    name: str
    category: str
    description: Optional[str] = None
    price: Optional[float] = None
    image_url: Optional[str] = None

class BreakfastCreate(BreakfastBase):
    pass

class BreakfastResponse(BreakfastBase):
    id: int
    is_available: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Order schemas
class OrderBase(BaseModel):
    item_name: str
    quantity: int = 1
    special_requests: Optional[str] = None
    delivery_date: datetime
    delivery_time: Optional[str] = None

class OrderCreate(OrderBase):
    pass

class OrderResponse(OrderBase):
    id: int
    user_id: int
    status: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Token schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
