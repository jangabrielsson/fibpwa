# Release Notes

## Version 1.0.0 (Initial Release)

**Release Date:** December 3, 2025

### Features

#### Core Functionality
- ✅ Real-time HC3 device control via REST API
- ✅ Dashboard with system overview, weather, and statistics
- ✅ Device management with room filtering
- ✅ Scene execution and monitoring
- ✅ Room organization and device grouping
- ✅ System settings and information

#### PWA Features
- ✅ Installable on mobile and desktop
- ✅ Offline capability with service worker
- ✅ Responsive design for all screen sizes
- ✅ Dark mode UI
- ✅ Fast loading with Vite

#### Device Support
- ✅ 30+ device types supported
- ✅ Configuration-driven device rendering
- ✅ Runtime-loadable device type definitions
- ✅ Smart UI elements (buttons, sliders, toggles)
- ✅ Type-specific value display

#### Backend
- ✅ Express.js REST API server
- ✅ Direct HC3 HTTP communication
- ✅ Basic authentication
- ✅ Error handling and logging
- ✅ CORS support

#### Distribution
- ✅ Docker support
- ✅ Raspberry Pi deployment scripts
- ✅ Systemd service files
- ✅ Package creation script

### Supported Device Types

Binary Switches, Multilevel Switches (Dimmers), Binary Sensors, Door/Window Sensors, Motion Sensors, Temperature Sensors, Humidity Sensors, Light Sensors, Energy Meters, Power Meters, Thermostats, HVAC Systems, Window Coverings, Color Controllers, Smoke Detectors, Flood Sensors, CO Detectors, Rain Sensors, Wind Sensors, Heat Detectors, Water Leak Sensors, Alarm Partitions, Remote Controllers, Players, and more.

### Installation Methods

- Standard (Node.js)
- Docker / Docker Compose
- Raspberry Pi with auto-start
- Manual deployment

### Documentation

- README.md - Main documentation
- INSTALL.md - Installation guide
- CONFIGURATION_GUIDE.md - Device type configuration
- DISTRIBUTION.md - Deployment and distribution guide
- QUICK_START.md - Quick reference
- public/DEVICETYPES_README.md - Device types reference

### Requirements

- Node.js 18+
- Fibaro Home Center 3
- Local network access to HC3

### Known Limitations

- Backend must be on same network as HC3 (or use VPN/tunnel)
- HTTP only (HTTPS requires additional setup)
- No built-in authentication (relies on HC3 credentials)
- Single user (no multi-user support)

### Security Considerations

- Designed for local network use
- Credentials stored in backend/.env
- Not recommended for public internet exposure without additional security
- Consider using VPN for remote access

### Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

### Next Release Plans

See GitHub issues for planned features and improvements.

---

## Contributing

Contributions welcome! Please see CONTRIBUTING.md for guidelines.

## License

MIT License - See LICENSE file for details.

## Acknowledgments

- Fibaro for HC3 platform
- React and Vite communities
- Tailwind CSS
- All contributors

---

**Thank you for using HC3 PWA!** 🏠✨
