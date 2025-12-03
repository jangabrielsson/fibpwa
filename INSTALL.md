# 🚀 Quick Installation Guide

## Choose Your Installation Method

### 1️⃣ Standard Installation (Recommended)

**Requirements:**
- Node.js 18 or higher
- npm or yarn

**Steps:**
```bash
# Install dependencies
npm install
cd backend && npm install && cd ..

# Configure (interactive)
npm run setup

# Or manually create backend/.env:
# HC3_HOST=192.168.1.100
# HC3_USERNAME=admin
# HC3_PASSWORD=your-password
# PORT=3001

# Start the application
# Terminal 1:
npm run start:backend

# Terminal 2:
npm run start:frontend
```

**Access:** http://localhost:3000

---

### 2️⃣ Docker Installation

**Requirements:**
- Docker
- Docker Compose

**Steps:**
```bash
# Option A: Using docker-compose
docker-compose up -d

# Option B: Build and run manually
docker build -t hc3-pwa .
docker run -p 3000:3000 -p 3001:3001 \
  -e HC3_HOST=192.168.1.100 \
  -e HC3_USERNAME=admin \
  -e HC3_PASSWORD=your-password \
  hc3-pwa
```

**Access:** http://localhost:3000

---

### 3️⃣ Raspberry Pi Installation

**Requirements:**
- Raspberry Pi (any model with 1GB+ RAM)
- Raspberry Pi OS

**Steps:**
```bash
chmod +x deployment/raspberry-pi-install.sh
./deployment/raspberry-pi-install.sh
```

This will:
- Install dependencies
- Configure the app
- Set up auto-start services
- Start the app

**Access:** http://raspberrypi.local:3000

---

## Post-Installation

### Configure Device Types
Edit `public/devicetypes.json` to customize device rendering.

### Install as PWA
1. Open the app in your browser
2. **Mobile:** Add to Home Screen
3. **Desktop:** Click install icon in address bar

### Troubleshooting
See `TROUBLESHOOTING.md` for common issues.

---

## Support

- 📖 Full documentation: `README.md`
- 🔧 Configuration guide: `CONFIGURATION_GUIDE.md`
- 🐛 Issues: GitHub Issues
- 💬 Questions: GitHub Discussions

---

**Enjoy your HC3 PWA!** 🎉
