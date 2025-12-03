# 📦 HC3 PWA - Distribution & Deployment Guide

## Distribution Options

### Option 1: GitHub Repository (Recommended)
Best for open-source distribution and community contributions.

**Steps:**
1. Create a GitHub repository
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - HC3 PWA"
   git remote add origin https://github.com/yourusername/hc3-pwa.git
   git push -u origin main
   ```
3. Users clone and run:
   ```bash
   git clone https://github.com/yourusername/hc3-pwa.git
   cd hc3-pwa
   npm install
   cd backend && npm install && cd ..
   npm run setup
   ```

### Option 2: Release Package (ZIP)
For users who don't use Git.

**Create release:**
```bash
npm run package
```

This creates a `hc3-pwa-release.zip` containing:
- All source code
- README and documentation
- Setup scripts
- Excluding node_modules (users run `npm install`)

### Option 3: Docker Container
For easy deployment across different platforms.

**Build and distribute:**
```bash
docker build -t hc3-pwa .
docker save hc3-pwa > hc3-pwa-docker.tar
```

Users load and run:
```bash
docker load < hc3-pwa-docker.tar
docker run -p 3000:3000 -p 3001:3001 hc3-pwa
```

### Option 4: Pre-built Binary (Advanced)
Use Electron to package as desktop app for Windows, Mac, Linux.

---

## Deployment Methods

### 1. Local Network Deployment (Current Setup)
**Best for:** Home use, single HC3 system

**Access:**
- Same computer: http://localhost:3000
- Other devices: http://[your-ip]:3000

**Pros:**
- Simple setup
- No internet required
- Direct HC3 access
- Secure (local network only)

**Cons:**
- Not accessible from outside network
- Requires running servers

---

### 2. Raspberry Pi Deployment
**Best for:** Always-on home server

**Setup:**
```bash
# On Raspberry Pi
git clone https://github.com/yourusername/hc3-pwa.git
cd hc3-pwa
npm install
cd backend && npm install && cd ..

# Configure backend/.env with HC3 credentials
nano backend/.env

# Set up as systemd service for auto-start
sudo cp deployment/hc3-pwa.service /etc/systemd/system/
sudo systemctl enable hc3-pwa
sudo systemctl start hc3-pwa
```

**Access from anywhere on your network:**
- http://raspberrypi.local:3000
- Or http://[pi-ip]:3000

---

### 3. Home Server / NAS Deployment
**Best for:** Synology, QNAP, or other NAS devices

**Docker Compose setup:**
```yaml
version: '3'
services:
  hc3-pwa:
    image: hc3-pwa
    ports:
      - "3000:3000"
      - "3001:3001"
    environment:
      - HC3_HOST=192.168.1.100
      - HC3_USERNAME=admin
      - HC3_PASSWORD=yourpassword
    restart: unless-stopped
```

---

### 4. Cloud Deployment with VPN
**Best for:** Access from anywhere while keeping HC3 secure

**Architecture:**
```
[Mobile/Laptop] 
    ↓ (VPN)
[Cloud Server with HC3 PWA]
    ↓ (VPN back to home)
[Your Home Network → HC3]
```

**Platforms:**
- DigitalOcean Droplet
- AWS EC2
- Google Cloud Compute
- Heroku (frontend only)

**Note:** Backend needs VPN or tunnel to reach HC3 on home network.

---

### 5. Static Hosting + Backend at Home
**Best for:** Low cost, good performance

**Frontend:** Deploy to static hosting
- Netlify (free)
- Vercel (free)
- GitHub Pages (free)
- Cloudflare Pages (free)

**Backend:** Run at home, expose via:
- Cloudflare Tunnel (free, secure)
- ngrok (free tier available)
- WireGuard VPN

**Setup:**
```bash
# Build frontend
npm run build

# Deploy to Netlify/Vercel
# Point VITE_API_URL to your exposed backend
```

---

## Pre-Deployment Checklist

### Security
- [ ] Change default passwords
- [ ] Use HTTPS in production
- [ ] Set up firewall rules
- [ ] Enable authentication on backend
- [ ] Use environment variables for secrets
- [ ] Add rate limiting
- [ ] Consider IP whitelisting

### Configuration
- [ ] Update `backend/.env` with correct HC3 credentials
- [ ] Set proper `VITE_API_URL` in frontend
- [ ] Configure CORS for your domains
- [ ] Update `devicetypes.json` for your devices

### Testing
- [ ] Test all device controls
- [ ] Verify scene execution
- [ ] Check on mobile devices
- [ ] Test PWA installation
- [ ] Verify offline functionality

---

## Building for Production

### Frontend
```bash
npm run build
```
Output: `dist/` folder with optimized files

### Backend
No build needed - runs directly with Node.js

### Full Production Build
```bash
# Frontend
npm run build

# Backend - just ensure dependencies installed
cd backend && npm ci --production

# Optional: minify/obfuscate backend code
```

---

## Packaging Scripts

Add to `package.json`:

```json
{
  "scripts": {
    "package": "node scripts/package.js",
    "deploy:build": "npm run build && cd backend && npm ci --production",
    "docker:build": "docker build -t hc3-pwa .",
    "docker:run": "docker-compose up -d"
  }
}
```

---

## Distribution Formats

### Format 1: Source Code (GitHub)
```
hc3-pwa/
├── README.md
├── package.json
├── src/
├── backend/
├── public/
└── setup.sh
```

Users: Clone, install, configure, run

### Format 2: Release ZIP
```
hc3-pwa-v1.0.0.zip
├── README.md
├── INSTALL.md
├── package.json
├── setup.sh/setup.bat
└── [source files]
```

Users: Extract, run setup script

### Format 3: Docker Image
```
hc3-pwa:latest (Docker Hub)
```

Users: `docker run` with environment variables

### Format 4: Installer (Windows/Mac/Linux)
Using Electron + electron-builder:
- `HC3-PWA-Setup-1.0.0.exe` (Windows)
- `HC3-PWA-1.0.0.dmg` (Mac)
- `HC3-PWA-1.0.0.AppImage` (Linux)

---

## Recommended Distribution Strategy

**For Community/Open Source:**
1. GitHub repository (main distribution)
2. Release page with ZIP files
3. Docker Hub image
4. npm package (optional)

**For Private/Enterprise:**
1. Private Git repository
2. Internal package registry
3. Docker registry
4. Automated deployment pipeline

---

## License Considerations

Add a LICENSE file:
- MIT License (permissive, recommended)
- Apache 2.0 (permissive with patent grant)
- GPL v3 (copyleft)

---

## Documentation for Users

Essential files:
- `README.md` - Overview and quick start
- `INSTALL.md` - Detailed installation
- `CONFIGURATION_GUIDE.md` - Device types config
- `TROUBLESHOOTING.md` - Common issues
- `API.md` - Backend API reference

---

## Update Strategy

**Version numbering:** Semantic Versioning (semver)
- 1.0.0 - Major.Minor.Patch
- 1.0.1 - Bug fixes
- 1.1.0 - New features
- 2.0.0 - Breaking changes

**Update notifications:**
- Check for updates on app start
- Display notification in UI
- Link to release notes

---

## Support Channels

- GitHub Issues
- Discussion forum
- Discord/Slack community
- Documentation wiki
- Video tutorials

---

## Next Steps for Distribution

1. **Choose your primary method** (GitHub recommended)
2. **Create repository structure**
3. **Write comprehensive README**
4. **Add installation scripts**
5. **Create first release**
6. **Set up CI/CD** (optional)
7. **Announce and share**

Would you like me to create any of these specific deployment configurations?
