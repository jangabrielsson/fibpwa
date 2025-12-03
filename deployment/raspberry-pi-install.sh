#!/bin/bash

# HC3 PWA Raspberry Pi Installation Script

set -e

echo "================================"
echo "HC3 PWA Raspberry Pi Installer"
echo "================================"
echo ""

# Check if running on Raspberry Pi
if [ ! -f /proc/device-tree/model ]; then
    echo "Warning: This may not be a Raspberry Pi"
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js not found. Installing..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

echo "Node.js version: $(node --version)"
echo "npm version: $(npm --version)"
echo ""

# Get HC3 credentials
echo "Please enter your HC3 connection details:"
read -p "HC3 IP Address: " HC3_HOST
read -p "HC3 Username: " HC3_USERNAME
read -sp "HC3 Password: " HC3_PASSWORD
echo ""

# Create .env file
cat > backend/.env << EOF
HC3_HOST=$HC3_HOST
HC3_USERNAME=$HC3_USERNAME
HC3_PASSWORD=$HC3_PASSWORD
PORT=3001
EOF

echo "✓ Configuration saved"
echo ""

# Install dependencies
echo "Installing dependencies..."
npm install
cd backend && npm install && cd ..
echo "✓ Dependencies installed"
echo ""

# Build frontend
echo "Building frontend..."
npm run build
echo "✓ Frontend built"
echo ""

# Install systemd services
echo "Installing systemd services..."
sudo cp deployment/hc3-pwa-backend.service /etc/systemd/system/
sudo cp deployment/hc3-pwa-frontend.service /etc/systemd/system/

# Update service file paths
sudo sed -i "s|/home/pi/hc3-pwa|$(pwd)|g" /etc/systemd/system/hc3-pwa-backend.service
sudo sed -i "s|/home/pi/hc3-pwa|$(pwd)|g" /etc/systemd/system/hc3-pwa-frontend.service
sudo sed -i "s|User=pi|User=$(whoami)|g" /etc/systemd/system/hc3-pwa-backend.service
sudo sed -i "s|User=pi|User=$(whoami)|g" /etc/systemd/system/hc3-pwa-frontend.service

sudo systemctl daemon-reload
sudo systemctl enable hc3-pwa-backend
sudo systemctl enable hc3-pwa-frontend
sudo systemctl start hc3-pwa-backend
sudo systemctl start hc3-pwa-frontend

echo "✓ Services installed and started"
echo ""

# Get local IP
LOCAL_IP=$(hostname -I | awk '{print $1}')

echo "================================"
echo "Installation Complete!"
echo "================================"
echo ""
echo "Access your HC3 PWA at:"
echo "  http://localhost:3000"
echo "  http://$LOCAL_IP:3000"
echo "  http://$(hostname).local:3000"
echo ""
echo "Service commands:"
echo "  sudo systemctl status hc3-pwa-backend"
echo "  sudo systemctl status hc3-pwa-frontend"
echo "  sudo systemctl restart hc3-pwa-backend"
echo "  sudo systemctl restart hc3-pwa-frontend"
echo "  sudo journalctl -u hc3-pwa-backend -f"
echo ""
echo "Enjoy your HC3 PWA! 🎉"
