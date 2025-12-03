# HC3 API Backend Server

Express.js backend server that connects to Fibaro HC3 via REST API.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment:
   ```bash
   cp .env.example .env
   ```

3. Edit `.env` with your HC3 credentials:
   ```env
   HC3_HOST=192.168.1.100
   HC3_USERNAME=admin
   HC3_PASSWORD=your-password
   PORT=3001
   ```

4. Start server:
   ```bash
   npm start
   ```

   Or with auto-reload during development:
   ```bash
   npm run dev
   ```

## API Endpoints

### System
- `GET /api/system/info` - System information
- `GET /api/system/context` - Comprehensive system context

### Devices
- `GET /api/devices` - All devices
- `GET /api/devices/:id` - Single device
- `POST /api/devices/:id/action` - Execute device action
- `PUT /api/devices/:id/property` - Update device property

### Scenes
- `GET /api/scenes` - All scenes
- `GET /api/scenes/:id` - Single scene
- `POST /api/scenes/:id/start` - Start scene
- `POST /api/scenes/:id/stop` - Stop scene

### Rooms
- `GET /api/rooms` - All rooms
- `GET /api/rooms/:id` - Single room

### Variables
- `GET /api/variables` - All global variables
- `GET /api/variables/:name` - Single variable
- `PUT /api/variables/:name` - Update variable

### Weather
- `GET /api/weather` - Current weather

### Users
- `GET /api/users` - All users

### Other
- `GET /api/refresh` - Refresh device states
- `GET /api/notifications` - Get notifications
- `GET /api/energy/:deviceId` - Energy statistics
- `GET /api/climate` - Climate zones

## Security Notes

- Always use HTTPS in production
- Store credentials securely
- Use environment variables for sensitive data
- Consider implementing rate limiting
- Add API authentication if exposing publicly
