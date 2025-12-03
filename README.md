# HC3 Control Center - PWA

A Progressive Web App (PWA) for controlling your Fibaro Home Center 3 (HC3) system. Built with React, Vite, Tailwind CSS, and Express.js.

## Features

✨ **Progressive Web App** - Installable on mobile and desktop devices  
🏠 **Dashboard** - System overview with weather, device stats, and sun schedule  
💡 **Device Control** - View and control all your HC3 devices  
🎬 **Scene Management** - Start and stop automation scenes  
🏘️ **Room Organization** - View devices organized by rooms  
⚙️ **Settings** - System information and app configuration  
🌙 **Dark Mode** - Modern, eye-friendly dark interface  
📱 **Responsive Design** - Works on phones, tablets, and desktops  
⚡ **Fast & Lightweight** - Optimized performance with Vite  
🔌 **Direct HC3 Connection** - No additional tools required, just your HC3 credentials

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Fibaro Home Center 3 on your local network
- HC3 username and password

## Quick Start

### Automatic Setup (Recommended)

```bash
npm run setup
```

This will:
- Install all dependencies
- Prompt you for HC3 credentials
- Configure the backend server

### Manual Setup

1. **Install dependencies:**
   ```bash
   npm install
   cd backend && npm install && cd ..
   ```

2. **Configure backend:**
   Copy `backend/.env.example` to `backend/.env` and edit:
   ```env
   HC3_HOST=192.168.1.100
   HC3_USERNAME=admin
   HC3_PASSWORD=your-password
   PORT=3001
   ```

3. **Start both servers:**
   
   Terminal 1 (Backend):
   ```bash
   npm run start:backend
   ```
   
   Terminal 2 (Frontend):
   ```bash
   npm run start:frontend
   ```

   The app will be available at `http://localhost:3000`

## Building for Production

```bash
npm run build
```

The optimized files will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Architecture

This PWA consists of two parts:

### Frontend (React + Vite)
- Modern React app with Vite for fast development
- Tailwind CSS for beautiful, responsive UI
- PWA capabilities for installation and offline use
- Runs on port 3000

### Backend (Express.js)
- REST API server that connects to your HC3
- Direct HTTP communication with HC3 REST API
- Handles authentication with Basic Auth
- Runs on port 3001

## How It Works

```
[Your Device] <---> [PWA Frontend] <---> [Backend API] <---> [HC3 System]
   (Browser)         (Port 3000)        (Port 3001)         (Your Network)
```

The backend acts as a bridge between the PWA and your HC3, handling authentication and API communication.

## PWA Installation

Once deployed to a web server with HTTPS:

1. **On Mobile:**
   - iOS: Tap the Share button, then "Add to Home Screen"
   - Android: Tap the menu (⋮) and select "Install app" or "Add to Home Screen"

2. **On Desktop:**
   - Chrome/Edge: Click the install icon (⊕) in the address bar
   - The app will open in its own window like a native app

## Project Structure

```
fibpwa/
├── public/              # Static assets
├── src/
│   ├── api/            # API client and mock data
│   ├── components/     # Reusable components
│   ├── pages/          # Page components
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── package.json        # Dependencies
```

## Available Scripts

- `npm run setup` - Run interactive setup wizard
- `npm run start:backend` - Start backend API server
- `npm run start:frontend` - Start frontend development server
- `npm run dev` - Start frontend (alias)
- `npm run build` - Build frontend for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Vite PWA Plugin** - PWA functionality

## Screenshots

The app includes:
- 📊 Dashboard with system status and weather
- 💡 Device control with toggles and status
- 🎬 Scene management with start/stop controls
- 🏘️ Room organization view
- ⚙️ Settings and system information

## License

MIT

## Support

For issues related to:
- **PWA app**: Open an issue in this repository
- **HC3 system**: Refer to Fibaro documentation
- **MCP server**: Check MCP server documentation

## Future Enhancements

- [ ] Real-time device updates via WebSocket
- [ ] Push notifications for alerts
- [ ] Custom dashboard widgets
- [ ] Energy consumption charts
- [ ] Automation rule editor
- [ ] Multi-language support
- [ ] Voice control integration
