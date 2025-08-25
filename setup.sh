#!/bin/bash

echo "🏨 Royal Palace Hotel - Setup Script"
echo "====================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3 first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Backend Setup
echo ""
echo "🔧 Setting up Backend..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install Python dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp env.example .env
    echo "⚠️  Please update the .env file with your configuration"
fi

# Seed the database
echo "Seeding database..."
python seed_data.py

echo "✅ Backend setup completed"

# Frontend Setup
echo ""
echo "🎨 Setting up Frontend..."
cd ../frontend

# Install Node.js dependencies
echo "Installing Node.js dependencies..."
npm install

echo "✅ Frontend setup completed"

# Admin Panel Setup
echo ""
echo "⚙️  Setting up Admin Panel..."
cd ../adminPanel

# Install Node.js dependencies
echo "Installing Node.js dependencies..."
npm install

echo "✅ Admin Panel setup completed"

# Return to root
cd ..

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Update backend/.env with your configuration"
echo "2. Start the backend: cd backend && source venv/bin/activate && uvicorn main:app --reload --host 0.0.0.0 --port 8000"
echo "3. Start the frontend: cd frontend && npm run dev"
echo "4. Start the admin panel: cd adminPanel && npm run dev"
echo ""
echo "🔐 Default credentials:"
echo "Admin: admin@royalpalace.com / admin123"
echo "Guest: guest1@example.com / password123"
echo ""
echo "🌐 Access URLs:"
echo "Frontend: http://localhost:5174"
echo "Admin Panel: http://localhost:5175"
echo "Backend API: http://localhost:8000"
echo "API Docs: http://localhost:8000/docs"
