import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import HC3ApiClient from './hc3Client.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize HC3 client
const hc3 = new HC3ApiClient(
  process.env.HC3_HOST,
  process.env.HC3_USERNAME,
  process.env.HC3_PASSWORD
);

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Error handler
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ==================== SYSTEM ====================

app.get('/api/system/info', asyncHandler(async (req, res) => {
  const info = await hc3.getSystemInfo();
  res.json(info);
}));

app.get('/api/system/context', asyncHandler(async (req, res) => {
  // Get comprehensive system context
  const [info, devices, rooms, scenes, variables, weather] = await Promise.all([
    hc3.getSystemInfo(),
    hc3.getDevices(),
    hc3.getRooms(),
    hc3.getScenes(),
    hc3.getGlobalVariables(),
    hc3.getWeather(),
  ]);

  res.json({
    system_info: info,
    device_count: devices.length,
    room_count: rooms.length,
    scene_count: scenes.length,
    variable_count: variables.length,
    weather_data: weather,
    devices: devices.slice(0, 10), // Sample
    rooms,
  });
}));

// ==================== DEVICES ====================

app.get('/api/devices', asyncHandler(async (req, res) => {
  const devices = await hc3.getDevices();
  res.json(devices);
}));

app.get('/api/devices/:id', asyncHandler(async (req, res) => {
  const device = await hc3.getDevice(req.params.id);
  res.json(device);
}));

app.post('/api/devices/:id/action', asyncHandler(async (req, res) => {
  const { action, args = [] } = req.body;
  const result = await hc3.callDeviceAction(req.params.id, action, args);
  res.json(result);
}));

app.put('/api/devices/:id/property', asyncHandler(async (req, res) => {
  const { property, value } = req.body;
  const result = await hc3.updateDeviceProperty(req.params.id, property, value);
  res.json(result);
}));

// ==================== SCENES ====================

app.get('/api/scenes', asyncHandler(async (req, res) => {
  const scenes = await hc3.getScenes();
  res.json(scenes);
}));

app.get('/api/scenes/:id', asyncHandler(async (req, res) => {
  const scene = await hc3.getScene(req.params.id);
  res.json(scene);
}));

app.post('/api/scenes/:id/start', asyncHandler(async (req, res) => {
  const result = await hc3.startScene(req.params.id);
  res.json({ success: true, result });
}));

app.post('/api/scenes/:id/stop', asyncHandler(async (req, res) => {
  const result = await hc3.stopScene(req.params.id);
  res.json({ success: true, result });
}));

// ==================== ROOMS ====================

app.get('/api/rooms', asyncHandler(async (req, res) => {
  const rooms = await hc3.getRooms();
  res.json(rooms);
}));

app.get('/api/rooms/:id', asyncHandler(async (req, res) => {
  const room = await hc3.getRoom(req.params.id);
  res.json(room);
}));

// ==================== VARIABLES ====================

app.get('/api/variables', asyncHandler(async (req, res) => {
  const variables = await hc3.getGlobalVariables();
  res.json(variables);
}));

app.get('/api/variables/:name', asyncHandler(async (req, res) => {
  const variable = await hc3.getGlobalVariable(req.params.name);
  res.json(variable);
}));

app.put('/api/variables/:name', asyncHandler(async (req, res) => {
  const { value } = req.body;
  const result = await hc3.setGlobalVariable(req.params.name, value);
  res.json(result);
}));

// ==================== WEATHER ====================

app.get('/api/weather', asyncHandler(async (req, res) => {
  const weather = await hc3.getWeather();
  res.json(weather);
}));

// ==================== USERS ====================

app.get('/api/users', asyncHandler(async (req, res) => {
  const users = await hc3.getUsers();
  res.json(users);
}));

// ==================== REFRESH STATES ====================

app.get('/api/refresh', asyncHandler(async (req, res) => {
  const timestamp = req.query.last || 0;
  const states = await hc3.refreshStates(timestamp);
  res.json(states);
}));

// ==================== NOTIFICATIONS ====================

app.get('/api/notifications', asyncHandler(async (req, res) => {
  const notifications = await hc3.getNotifications();
  res.json(notifications);
}));

app.put('/api/notifications/:id/read', asyncHandler(async (req, res) => {
  const result = await hc3.markNotificationRead(req.params.id);
  res.json(result);
}));

// ==================== ENERGY ====================

app.get('/api/energy/:deviceId', asyncHandler(async (req, res) => {
  const stats = await hc3.getEnergyStats(req.params.deviceId);
  res.json(stats);
}));

// ==================== CLIMATE ====================

app.get('/api/climate', asyncHandler(async (req, res) => {
  const zones = await hc3.getClimateZones();
  res.json(zones);
}));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║   HC3 API Server                           ║
║   Running on http://localhost:${PORT}       ║
╚════════════════════════════════════════════╝

Connected to HC3: ${process.env.HC3_HOST}
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\nSIGINT signal received: closing HTTP server');
  process.exit(0);
});
