from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
from models import Room, Breakfast, User, Booking, Experience, Order
from passlib.context import CryptContext
import json
from datetime import datetime, timedelta

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password):
    return pwd_context.hash(password)

def create_tables():
    Base.metadata.create_all(bind=engine)
    print("Database tables created")

def seed_rooms():
    db = SessionLocal()
    
    # Check if rooms already exist
    existing_rooms = db.query(Room).count()
    if existing_rooms > 0:
        print("Rooms already seeded, skipping...")
        return
    
    rooms_data = [
        {
            "name": "Presidential Suite",
            "type": "presidential",
            "description": "Our most prestigious accommodation, the Presidential Suite is the epitome of royal luxury. Spanning over 3,000 square feet, this magnificent suite offers unparalleled opulence and privacy.",
            "size": "3,000 sq ft",
            "capacity": 6,
            "price_per_night": 2500.0,
            "amenities": json.dumps([
                "Private terrace with panoramic city views",
                "Grand piano and entertainment room",
                "24/7 dedicated butler service",
                "Private dining room for 12 guests",
                "Master bedroom with king-size canopy bed",
                "Marble bathroom with gold fixtures",
                "Walk-in closet and dressing room",
                "Private study with fireplace",
                "Kitchen with personal chef available",
                "Private elevator access",
                "Champagne service upon arrival",
                "Complimentary airport transfers"
            ]),
            "features": json.dumps([
                "Floor-to-ceiling windows",
                "Hand-carved furniture",
                "Original artwork",
                "Crystal chandeliers",
                "Silk drapery and linens",
                "Bespoke toiletries"
            ]),
            "image_url": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            "name": "Royal Suite",
            "type": "royal",
            "description": "The Royal Suite embodies sophisticated luxury with its elegant design and exceptional amenities. Perfect for discerning guests seeking the ultimate in comfort and style.",
            "size": "2,200 sq ft",
            "capacity": 4,
            "price_per_night": 1800.0,
            "amenities": json.dumps([
                "Private balcony with city views",
                "Separate living and dining areas",
                "Personal concierge service",
                "In-suite dining available 24/7",
                "King-size bed with silk linens",
                "Marble bathroom with rain shower",
                "Walk-in wardrobe",
                "Private study area",
                "Mini bar with premium spirits",
                "Complimentary breakfast",
                "Evening turndown service",
                "Access to executive lounge"
            ]),
            "features": json.dumps([
                "Contemporary luxury design",
                "Premium furnishings",
                "Smart home technology",
                "High-speed internet",
                "55-inch 4K television",
                "Luxury bath amenities"
            ]),
            "image_url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            "name": "Luxury Suite",
            "type": "luxury",
            "description": "The Luxury Suite offers a perfect blend of comfort and elegance, featuring spacious accommodations and premium amenities for the discerning traveler.",
            "size": "1,500 sq ft",
            "capacity": 3,
            "price_per_night": 1200.0,
            "amenities": json.dumps([
                "Spacious living area",
                "King-size bed with premium linens",
                "Marble bathroom with bathtub",
                "Work desk and ergonomic chair",
                "Mini bar with refreshments",
                "Complimentary coffee service",
                "Daily housekeeping",
                "Room service available",
                "High-speed Wi-Fi",
                "Flat-screen television",
                "In-room safe",
                "Climate control"
            ]),
            "features": json.dumps([
                "Modern luxury design",
                "Premium bedding",
                "Soundproof windows",
                "Blackout curtains",
                "Luxury toiletries",
                "Daily newspaper delivery"
            ]),
            "image_url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            "name": "Deluxe Room",
            "type": "deluxe",
            "description": "Our Deluxe Rooms offer refined comfort and classic elegance, providing a perfect retreat for guests seeking quality accommodations with exceptional service.",
            "size": "650 sq ft",
            "capacity": 2,
            "price_per_night": 800.0,
            "amenities": json.dumps([
                "Queen or King-size bed",
                "Private bathroom with shower",
                "Work desk and chair",
                "Mini bar",
                "Coffee and tea facilities",
                "Daily housekeeping",
                "Room service",
                "High-speed Wi-Fi",
                "Flat-screen television",
                "In-room safe",
                "Climate control",
                "City or courtyard views"
            ]),
            "features": json.dumps([
                "Classic hotel design",
                "Comfortable bedding",
                "Soundproof windows",
                "Blackout curtains",
                "Luxury toiletries",
                "Iron and ironing board"
            ]),
            "image_url": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        }
    ]
    
    for room_data in rooms_data:
        room = Room(**room_data)
        db.add(room)
    
    db.commit()
    print(f"Seeded {len(rooms_data)} rooms")

def seed_breakfast():
    db = SessionLocal()
    
    # Check if breakfast items already exist
    existing_breakfast = db.query(Breakfast).count()
    if existing_breakfast > 0:
        print("Breakfast items already seeded, skipping...")
        return
    
    breakfast_data = [
        # Continental Delights
        {
            "name": "Royal Croissant Assortment",
            "category": "continental",
            "description": "Buttery croissants with chocolate, almond, and plain varieties",
            "price": 18.0,
            "image_url": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            "name": "Artisanal Bread Basket",
            "category": "continental",
            "description": "Selection of sourdough, brioche, and whole grain breads",
            "price": 16.0,
            "image_url": "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            "name": "Fresh Fruit Platter",
            "category": "continental",
            "description": "Seasonal fruits with honey and Greek yogurt",
            "price": 14.0,
            "image_url": "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        
        # English Royal Breakfast
        {
            "name": "Full English Breakfast",
            "category": "english",
            "description": "Eggs, bacon, sausages, mushrooms, tomatoes, and black pudding",
            "price": 28.0,
            "image_url": "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            "name": "Eggs Benedict Royal",
            "category": "english",
            "description": "Poached eggs on English muffins with hollandaise sauce",
            "price": 24.0,
            "image_url": "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            "name": "Scottish Smoked Salmon",
            "category": "english",
            "description": "With cream cheese, capers, and red onion",
            "price": 26.0,
            "image_url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        
        # International Cuisine
        {
            "name": "Japanese Breakfast Set",
            "category": "international",
            "description": "Miso soup, rice, grilled fish, and pickled vegetables",
            "price": 32.0,
            "image_url": "https://images.unsplash.com/photo-1553621042-f6e147245754?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            "name": "Mediterranean Morning",
            "category": "international",
            "description": "Feta cheese, olives, tomatoes, and fresh herbs",
            "price": 22.0,
            "image_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            "name": "American Pancake Stack",
            "category": "international",
            "description": "Fluffy pancakes with maple syrup and butter",
            "price": 20.0,
            "image_url": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        
        # Healthy & Wellness
        {
            "name": "Acai Bowl Supreme",
            "category": "healthy",
            "description": "Acai berries, granola, banana, and honey",
            "price": 18.0,
            "image_url": "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            "name": "Quinoa Power Bowl",
            "category": "healthy",
            "description": "Quinoa, avocado, eggs, and fresh vegetables",
            "price": 24.0,
            "image_url": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            "name": "Green Smoothie Bowl",
            "category": "healthy",
            "description": "Spinach, kale, banana, and coconut milk",
            "price": 16.0,
            "image_url": "https://images.unsplash.com/photo-1553530666-ba11a7da3888?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        }
    ]
    
    for breakfast_data_item in breakfast_data:
        breakfast = Breakfast(**breakfast_data_item)
        db.add(breakfast)
    
    db.commit()
    print(f"Seeded {len(breakfast_data)} breakfast items")

def seed_users():
    db = SessionLocal()
    
    # Check if users already exist
    existing_users = db.query(User).count()
    if existing_users > 0:
        print("Users already seeded, skipping...")
        return
    
    users_data = [
        {
            "email": "guest1@example.com",
            "full_name": "John Smith",
            "hashed_password": get_password_hash("password123"),
            "is_active": True,
            "is_admin": False
        },
        {
            "email": "guest2@example.com",
            "full_name": "Sarah Johnson",
            "hashed_password": get_password_hash("password123"),
            "is_active": True,
            "is_admin": False
        },
        {
            "email": "guest3@example.com",
            "full_name": "Michael Brown",
            "hashed_password": get_password_hash("password123"),
            "is_active": True,
            "is_admin": False
        },
        {
            "email": "admin@royalpalace.com",
            "full_name": "Admin User",
            "hashed_password": get_password_hash("admin123"),
            "is_active": True,
            "is_admin": True
        }
    ]
    
    for user_data in users_data:
        user = User(**user_data)
        db.add(user)
    
    db.commit()
    print(f"Seeded {len(users_data)} users")

def seed_bookings():
    db = SessionLocal()
    
    # Check if bookings already exist
    existing_bookings = db.query(Booking).count()
    if existing_bookings > 0:
        print("Bookings already seeded, skipping...")
        return
    
    # Get users and rooms
    users = db.query(User).filter(User.is_admin == False).all()
    rooms = db.query(Room).all()
    
    if not users or not rooms:
        print("No users or rooms found for seeding bookings")
        return
    
    bookings_data = [
        {
            "user_id": users[0].id,
            "room_id": rooms[0].id,
            "check_in_date": datetime.now() + timedelta(days=5),
            "check_out_date": datetime.now() + timedelta(days=8),
            "guests": 2,
            "special_requests": "Early check-in preferred",
            "total_price": 7500.0,
            "status": "confirmed"
        },
        {
            "user_id": users[1].id,
            "room_id": rooms[1].id,
            "check_in_date": datetime.now() + timedelta(days=10),
            "check_out_date": datetime.now() + timedelta(days=12),
            "guests": 1,
            "special_requests": "Room with city view",
            "total_price": 3600.0,
            "status": "pending"
        },
        {
            "user_id": users[2].id,
            "room_id": rooms[2].id,
            "check_in_date": datetime.now() - timedelta(days=5),
            "check_out_date": datetime.now() - timedelta(days=2),
            "guests": 3,
            "special_requests": "Late check-out if possible",
            "total_price": 3600.0,
            "status": "completed"
        }
    ]
    
    for booking_data in bookings_data:
        booking = Booking(**booking_data)
        db.add(booking)
    
    db.commit()
    print(f"Seeded {len(bookings_data)} bookings")

def seed_experiences():
    db = SessionLocal()
    
    # Check if experiences already exist
    existing_experiences = db.query(Experience).count()
    if existing_experiences > 0:
        print("Experiences already seeded, skipping...")
        return
    
    # Get users
    users = db.query(User).filter(User.is_admin == False).all()
    
    if not users:
        print("No users found for seeding experiences")
        return
    
    experiences_data = [
        {
            "user_id": users[0].id,
            "experience_type": "spa",
            "experience_name": "Royal Spa Treatment",
            "date": datetime.now() + timedelta(days=6),
            "time": "14:00",
            "guests": 1,
            "special_requests": "Aromatherapy massage",
            "status": "confirmed"
        },
        {
            "user_id": users[1].id,
            "experience_type": "dining",
            "experience_name": "Chef's Table Experience",
            "date": datetime.now() + timedelta(days=11),
            "time": "19:00",
            "guests": 2,
            "special_requests": "Wine pairing included",
            "status": "pending"
        },
        {
            "user_id": users[2].id,
            "experience_type": "activities",
            "experience_name": "City Tour with Guide",
            "date": datetime.now() + timedelta(days=3),
            "time": "10:00",
            "guests": 2,
            "special_requests": "Private guide preferred",
            "status": "confirmed"
        }
    ]
    
    for experience_data in experiences_data:
        experience = Experience(**experience_data)
        db.add(experience)
    
    db.commit()
    print(f"Seeded {len(experiences_data)} experiences")

def seed_orders():
    db = SessionLocal()
    
    # Check if orders already exist
    existing_orders = db.query(Order).count()
    if existing_orders > 0:
        print("Orders already seeded, skipping...")
        return
    
    # Get users
    users = db.query(User).filter(User.is_admin == False).all()
    
    if not users:
        print("No users found for seeding orders")
        return
    
    orders_data = [
        {
            "user_id": users[0].id,
            "item_name": "Full English Breakfast",
            "quantity": 2,
            "special_requests": "Extra crispy bacon",
            "delivery_date": datetime.now() + timedelta(days=6),
            "delivery_time": "08:00",
            "status": "confirmed"
        },
        {
            "user_id": users[1].id,
            "item_name": "Continental Breakfast",
            "quantity": 1,
            "special_requests": "No dairy products",
            "delivery_date": datetime.now() + timedelta(days=11),
            "delivery_time": "07:30",
            "status": "pending"
        },
        {
            "user_id": users[2].id,
            "item_name": "Acai Bowl Supreme",
            "quantity": 1,
            "special_requests": "Extra granola",
            "delivery_date": datetime.now() + timedelta(days=3),
            "delivery_time": "09:00",
            "status": "delivered"
        }
    ]
    
    for order_data in orders_data:
        order = Order(**order_data)
        db.add(order)
    
    db.commit()
    print(f"Seeded {len(orders_data)} orders")

if __name__ == "__main__":
    print("Seeding database...")
    create_tables()
    seed_rooms()
    seed_breakfast()
    seed_users()
    seed_bookings()
    seed_experiences()
    seed_orders()
    print("Database seeding completed!")
