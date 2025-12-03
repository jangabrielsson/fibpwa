import { useState, useEffect } from 'react';
import { 
  Power, ToggleLeft, ToggleRight, Battery, Thermometer, Lightbulb, 
  SunDim, Activity, Droplets, Sun, DoorOpen, Lock, Zap, ShieldAlert, 
  Palette, Wifi, Target, ChevronUp, ChevronDown, Square
} from 'lucide-react';
import hc3Client from '../api/hc3Client';
import { 
  loadDeviceTypesConfig,
  getDeviceIcon, 
  getDeviceValue, 
  getDeviceActions, 
  formatDeviceState,
  isControllableDevice 
} from '../utils/deviceUtils';

function Devices() {
  const [devices, setDevices] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Load device types configuration first
        await loadDeviceTypesConfig();
        
        const [devicesData, roomsData] = await Promise.all([
          hc3Client.getDevices(),
          hc3Client.getRooms(),
        ]);
        setDevices(devicesData);
        setRooms(roomsData);
      } catch (err) {
        console.error('Failed to fetch devices:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredDevices = selectedRoom === 'all' 
    ? devices 
    : devices.filter(d => d.roomID === parseInt(selectedRoom));

  const getRoomName = (roomID) => {
    const room = rooms.find(r => r.id === roomID);
    return room ? room.name : 'Unknown Room';
  };

  const IconComponent = ({ name, ...props }) => {
    const icons = {
      Power, Lightbulb, SunDim, Activity, Droplets, Sun, DoorOpen, 
      Lock, Zap, ShieldAlert, Palette, Wifi, Thermometer, Battery, Target
    };
    const Icon = icons[name] || Power;
    return <Icon {...props} />;
  };

  const executeDeviceAction = async (deviceId, actionName, args = []) => {
    try {
      await hc3Client.callDeviceAction(deviceId, actionName, args);
      
      // Refresh the specific device after action
      setTimeout(async () => {
        try {
          const updatedDevice = await hc3Client.getDevice(deviceId);
          setDevices(prevDevices =>
            prevDevices.map(device =>
              device.id === deviceId ? updatedDevice : device
            )
          );
        } catch (err) {
          console.error('Failed to refresh device:', err);
        }
      }, 500);
    } catch (err) {
      console.error(`Failed to execute action ${actionName}:`, err);
    }
  };

  const toggleDevice = (deviceId) => {
    executeDeviceAction(deviceId, 'toggle');
  };

  const setDeviceLevel = (deviceId, level) => {
    executeDeviceAction(deviceId, 'setValue', [level]);
  };

  const controlRollerShutter = (deviceId, action) => {
    executeDeviceAction(deviceId, action);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Power size={48} className="mx-auto mb-4 text-primary-500 animate-pulse" />
          <p className="text-slate-400">Loading devices...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6 text-center">
        <p className="text-red-400 mb-2">Failed to load devices</p>
        <p className="text-sm text-slate-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Devices</h1>
        <select
          value={selectedRoom}
          onChange={(e) => setSelectedRoom(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Rooms</option>
          {rooms.map(room => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDevices.map(device => {
          const iconInfo = getDeviceIcon(device);
          const deviceValue = getDeviceValue(device);
          const actions = getDeviceActions(device);
          const state = formatDeviceState(device);
          const controllable = isControllableDevice(device);

          return (
            <div
              key={device.id}
              className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-slate-600 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <IconComponent name={iconInfo.icon} size={24} className={iconInfo.color} />
                  <div>
                    <h3 className="font-semibold">{device.name}</h3>
                    <p className="text-sm text-slate-400">{getRoomName(device.roomID)}</p>
                    {device.type && (
                      <p className="text-xs text-slate-500 mt-0.5">{device.type.split('.').pop()}</p>
                    )}
                  </div>
                </div>
                
                {/* Primary Value Display */}
                {deviceValue && (
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${
                      deviceValue.type === 'boolean' 
                        ? deviceValue.value ? 'text-green-400' : 'text-slate-500'
                        : 'text-primary-400'
                    }`}>
                      {deviceValue.label}
                    </div>
                  </div>
                )}
              </div>

              {/* Device Controls */}
              {controllable && (
                <div className="mb-4 space-y-2">
                  <div className="flex gap-2 flex-wrap">
                    {actions.map((action, idx) => {
                      // Toggle switch for on/off devices
                      if (action.type === 'toggle') {
                        const isOn = device.properties?.value;
                        return (
                          <button
                            key={idx}
                            onClick={() => toggleDevice(device.id)}
                            className={`flex-1 min-w-[120px] py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors ${
                              isOn
                                ? 'bg-primary-500 hover:bg-primary-600 text-white'
                                : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
                            }`}
                          >
                            {isOn ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                            {action.label}
                          </button>
                        );
                      }
                      
                      // Slider for level control
                      if (action.type === 'slider') {
                        return (
                          <div key={idx} className="w-full">
                            <label className="text-xs text-slate-400 mb-1 block">{action.label}</label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={device.properties?.value || 0}
                              onChange={(e) => setDeviceLevel(device.id, parseInt(e.target.value))}
                              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary-500"
                            />
                          </div>
                        );
                      }
                      
                      // Regular buttons
                      if (action.type === 'button') {
                        let icon = null;
                        if (action.name === 'open') icon = <ChevronUp size={16} />;
                        else if (action.name === 'close') icon = <ChevronDown size={16} />;
                        else if (action.name === 'stop') icon = <Square size={16} />;
                        else if (action.name === 'turnOn') icon = <Power size={16} />;
                        else if (action.name === 'turnOff') icon = <Power size={16} />;
                        
                        return (
                          <button
                            key={idx}
                            onClick={() => executeDeviceAction(device.id, action.name)}
                            className="flex-1 min-w-[100px] py-2 px-3 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors flex items-center justify-center gap-1 text-sm"
                          >
                            {icon}
                            {action.label}
                          </button>
                        );
                      }
                      
                      return null;
                    })}
                  </div>
                </div>
              )}

              {/* Device Properties */}
              <div className="space-y-2 text-sm">
                {state.secondary.map((prop, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-slate-400 flex items-center gap-2">
                      <IconComponent name={prop.icon} size={16} />
                      {prop.label}
                    </span>
                    <span className={`font-semibold ${
                      prop.critical ? 'text-red-400' : 'text-slate-200'
                    }`}>
                      {prop.value}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                  <span className="text-slate-400">Status</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    device.enabled
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {device.enabled ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredDevices.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <Power size={48} className="mx-auto mb-4 opacity-50" />
          <p>No devices found in this room</p>
        </div>
      )}
    </div>
  );
}

export default Devices;
