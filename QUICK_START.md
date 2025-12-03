# 🚀 Quick Start Guide

## Your HC3 PWA is Ready!

### What's Running

✅ **Backend API Server**: http://localhost:3001  
   - Connected to HC3: 192.168.50.57
   - Provides REST API for HC3 control

✅ **Frontend PWA**: http://localhost:3000  
   - Beautiful, responsive web interface
   - Real-time device control
   - Installable as native app

### Accessing Your App

**On This Computer:**
- http://localhost:3000

**On Other Devices (same network):**
- http://192.168.50.88:3000

### Features You Can Use Now

1. **Dashboard** - View system status, weather, statistics
2. **Devices** - Control all your HC3 devices
   - Toggle switches
   - View battery levels
   - Filter by room
3. **Scenes** - Start and stop automation scenes
4. **Rooms** - Browse devices by room
5. **Settings** - View system information

### Installing as PWA

**On Mobile:**
- **iOS**: Tap Share → "Add to Home Screen"
- **Android**: Tap Menu (⋮) → "Install app"

**On Desktop:**
- **Chrome/Edge**: Click install icon (⊕) in address bar

### Stopping the Servers

Press `Ctrl+C` in each terminal window running the servers.

### Restarting Later

Terminal 1:
```bash
cd /Users/jangabrielsson/Desktop/Fibaro/fibpwa/backend
node server.js
```

Terminal 2:
```bash
cd /Users/jangabrielsson/Desktop/Fibaro/fibpwa
npm run dev
```

### Project Structure

```
fibpwa/
├── backend/           # Express.js API server
│   ├── server.js      # Main server file
│   ├── hc3Client.js   # HC3 REST API client
│   └── .env           # Your HC3 credentials
│
├── src/               # React frontend
│   ├── api/           # API client
│   ├── components/    # UI components
│   └── pages/         # App pages
│
├── public/            # Static assets
└── README.md          # Full documentation
```

### Troubleshooting

**Can't connect to HC3?**
- Check that HC3 IP is correct in `backend/.env`
- Ensure HC3 is on the same network
- Verify credentials are correct

**Frontend not loading data?**
- Make sure backend is running on port 3001
- Check browser console for errors (F12)

**Port already in use?**
- Backend: Change `PORT` in `backend/.env`
- Frontend: It will prompt for alternative port

### Next Steps

- Try toggling some devices
- Start a scene
- Install the PWA on your phone
- Bookmark http://192.168.50.88:3000 for easy access

### Security Notes

⚠️ **For Local Network Use Only**
- This setup is designed for local network use
- HC3 credentials are stored in `backend/.env`
- Don't expose the backend to the internet without proper security

For production deployment with HTTPS, see the README.md file.

---

**Enjoy your HC3 PWA!** 🏠✨
