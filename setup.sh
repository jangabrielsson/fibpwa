#!/bin/bash

# HC3 PWA Setup Script
echo "🏠 HC3 PWA Setup"
echo "================="
echo ""

# Check if .env exists in backend
if [ ! -f backend/.env ]; then
    echo "⚙️  Setting up backend configuration..."
    echo ""
    echo "Please enter your HC3 connection details:"
    echo ""
    
    read -p "HC3 IP Address (e.g., 192.168.1.100): " HC3_HOST
    read -p "HC3 Username (e.g., admin): " HC3_USERNAME
    read -sp "HC3 Password: " HC3_PASSWORD
    echo ""
    echo ""
    
    # Create .env file
    cat > backend/.env << EOF
# HC3 Connection Settings
HC3_HOST=$HC3_HOST
HC3_USERNAME=$HC3_USERNAME
HC3_PASSWORD=$HC3_PASSWORD

# Server Settings
PORT=3001
EOF
    
    echo "✅ Backend configuration saved!"
    echo ""
else
    echo "✅ Backend configuration already exists"
    echo ""
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
    echo ""
fi

if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend && npm install && cd ..
    echo ""
fi

echo "✅ Setup complete!"
echo ""
echo "To start the application:"
echo "  1. Start backend:  cd backend && npm start"
echo "  2. Start frontend: npm run dev"
echo ""
echo "Or use the start scripts:"
echo "  npm run start:backend"
echo "  npm run start:frontend"
echo ""
