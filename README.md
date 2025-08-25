# Royal Palace Hotel - Complete Booking System

A comprehensive hotel booking system with a modern frontend, admin panel, and FastAPI backend. Built with React, TypeScript, Tailwind CSS, and Python.

## 🏗️ Project Structure

```
universalHotelBookingSite/
├── frontend/          # User-facing React application
├── adminPanel/        # Admin panel React application  
├── backend/           # FastAPI backend server
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## 🚀 Features

### Frontend (User Interface)
- **Modern Dark Theme**: Elegant dark design with gold accents
- **Video Hero Section**: Immersive landing page experience
- **Room Booking**: Browse and book luxury rooms and suites
- **Breakfast Menu**: Order from royal breakfast selections
- **User Authentication**: Secure login and registration system
- **Responsive Design**: Works perfectly on all devices

### Admin Panel
- **Dashboard Analytics**: Real-time hotel statistics
- **Room Management**: Add, edit, and delete hotel rooms
- **Booking Management**: View and manage all reservations
- **User Management**: Manage guest accounts and status
- **Menu Management**: Control breakfast menu items
- **Order Tracking**: Monitor room service orders
- **Experience Coordination**: Manage spa and activities

### Backend API
- **FastAPI Framework**: High-performance Python API
- **JWT Authentication**: Secure token-based authentication
- **SQLAlchemy ORM**: Database management with SQLite
- **Comprehensive Endpoints**: Full CRUD operations for all entities
- **Admin Authorization**: Role-based access control
- **CORS Support**: Cross-origin resource sharing enabled

## 🛠️ Tech Stack

### Frontend & Admin Panel
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Vite** - Fast build tool and dev server

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **SQLite** - Lightweight database (production: PostgreSQL)
- **JWT** - JSON Web Token authentication
- **Pydantic** - Data validation and serialization
- **Uvicorn** - ASGI server

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- Git

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd universalHotelBookingSite
```

### 2. Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Seed the database
python seed_data.py

# Start the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Admin Panel Setup
```bash
cd adminPanel

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🔐 Default Credentials

### Admin Panel
- **Email**: `admin@royalpalace.com`
- **Password**: `admin123`

### Sample Guest Users
- **Email**: `guest1@example.com` / **Password**: `password123`
- **Email**: `guest2@example.com` / **Password**: `password123`
- **Email**: `guest3@example.com` / **Password**: `password123`

## 🌐 Access URLs

- **Frontend**: http://localhost:5174
- **Admin Panel**: http://localhost:5175
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 📊 Sample Data

The system comes pre-loaded with:

### Rooms
- Presidential Suite ($2,500/night)
- Royal Suite ($1,800/night)
- Luxury Suite ($1,200/night)
- Deluxe Suite ($800/night)

### Breakfast Menu
- Continental, English, International, and Healthy categories
- 12 different breakfast items with pricing

### Sample Bookings
- 3 sample bookings with different statuses
- Realistic guest information and room assignments

### Experiences
- Spa treatments, dining experiences, and activities
- Various booking statuses and guest preferences

## 🔧 Development

### Backend Development
```bash
cd backend
source venv/bin/activate

# Run with auto-reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Run tests
pytest

# Check API documentation
# Visit http://localhost:8000/docs
```

### Frontend Development
```bash
cd frontend

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Admin Panel Development
```bash
cd adminPanel

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 API Endpoints

### Public Endpoints
- `GET /health` - Health check
- `GET /rooms` - Get all rooms
- `GET /breakfast` - Get breakfast menu
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Protected Endpoints (User)
- `GET /bookings` - User's bookings
- `POST /bookings` - Create booking
- `GET /experiences` - Get experiences
- `POST /experiences` - Book experience
- `POST /breakfast/order` - Order breakfast
- `GET /orders` - User's orders

### Admin Endpoints
- `GET /admin/users` - Get all users
- `PUT /admin/users/{id}/status` - Update user status
- `GET /admin/rooms` - Get all rooms
- `POST /admin/rooms` - Create room
- `PUT /admin/rooms/{id}` - Update room
- `DELETE /admin/rooms/{id}` - Delete room
- `GET /admin/bookings` - Get all bookings
- `PUT /admin/bookings/{id}/status` - Update booking status
- `GET /admin/breakfast` - Get all breakfast items
- `POST /admin/breakfast` - Create breakfast item
- `PUT /admin/breakfast/{id}` - Update breakfast item
- `DELETE /admin/breakfast/{id}` - Delete breakfast item
- `GET /admin/orders` - Get all orders
- `PUT /admin/orders/{id}/status` - Update order status
- `GET /admin/experiences` - Get all experiences
- `PUT /admin/experiences/{id}/status` - Update experience status

## 🚀 Deployment

### Backend Deployment
1. Set up a production database (PostgreSQL recommended)
2. Update environment variables
3. Deploy to your preferred platform (Heroku, AWS, DigitalOcean, etc.)

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Update API base URL for production

### Admin Panel Deployment
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Update API base URL for production

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt password encryption
- **CORS Protection**: Configured cross-origin requests
- **Input Validation**: Pydantic data validation
- **Admin Authorization**: Role-based access control
- **Protected Routes**: Frontend route protection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the API documentation at `/docs` endpoint
- Review the code comments for implementation details

## 🎯 Future Enhancements

- [ ] Real-time notifications
- [ ] Payment integration
- [ ] Email notifications
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Mobile app
- [ ] Integration with external booking systems
- [ ] Advanced reporting features
- [ ] Customer review system
- [ ] Loyalty program

---

**Built with ❤️ for the Royal Palace Hotel**
