import { useState, useEffect } from 'react';
import { DoorOpen, ChevronRight } from 'lucide-react';
import hc3Client from '../api/hc3Client';

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [roomsData, devicesData] = await Promise.all([
          hc3Client.getRooms(),
          hc3Client.getDevices(),
        ]);
        setRooms(roomsData);
        setDevices(devicesData);
      } catch (err) {
        console.error('Failed to fetch rooms:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getDeviceCount = (roomId) => {
    return devices.filter(d => d.roomID === roomId && d.visible).length;
  };

  const getRoomIconColor = (color) => {
    const colors = {
      purple: 'text-purple-400 bg-purple-500/20',
      blue: 'text-blue-400 bg-blue-500/20',
      green: 'text-green-400 bg-green-500/20',
      red: 'text-red-400 bg-red-500/20',
      yellow: 'text-yellow-400 bg-yellow-500/20',
      default: 'text-slate-400 bg-slate-700',
    };
    return colors[color] || colors.default;
  };

  const getCategoryLabel = (category) => {
    const labels = {
      pantry: 'Pantry',
      porch: 'Porch',
      bedroom: 'Bedroom',
      bathroom: 'Bathroom',
      kitchen: 'Kitchen',
      living_room: 'Living Room',
      other: 'Other',
    };
    return labels[category] || category;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <DoorOpen size={48} className="mx-auto mb-4 text-primary-500 animate-pulse" />
          <p className="text-slate-400">Loading rooms...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6 text-center">
        <p className="text-red-400 mb-2">Failed to load rooms</p>
        <p className="text-sm text-slate-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Rooms</h1>
        <div className="text-sm text-slate-400">
          {rooms.length} rooms
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {rooms.map(room => (
          <div
            key={room.id}
            className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-slate-600 transition-colors cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className={`p-3 rounded-lg ${getRoomIconColor(room.iconColor)}`}>
                  <DoorOpen size={28} />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{room.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-slate-400">
                      {getCategoryLabel(room.category)}
                    </span>
                    <span className="text-sm text-slate-500">•</span>
                    <span className="text-sm text-slate-400">
                      {getDeviceCount(room.id)} devices
                    </span>
                    {room.isDefault && (
                      <>
                        <span className="text-sm text-slate-500">•</span>
                        <span className="text-xs px-2 py-1 bg-primary-500/20 text-primary-400 rounded">
                          Default
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <ChevronRight 
                size={24} 
                className="text-slate-400 group-hover:text-slate-200 transition-colors" 
              />
            </div>

            {/* Room Devices Preview */}
            {getDeviceCount(room.id) > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-700">
                <div className="flex flex-wrap gap-2">
                  {devices
                    .filter(d => d.roomID === room.id && d.visible)
                    .slice(0, 4)
                    .map(device => (
                      <span
                        key={device.id}
                        className="text-xs px-2 py-1 bg-slate-700 text-slate-300 rounded"
                      >
                        {device.name}
                      </span>
                    ))}
                  {getDeviceCount(room.id) > 4 && (
                    <span className="text-xs px-2 py-1 bg-slate-700 text-slate-400 rounded">
                      +{getDeviceCount(room.id) - 4} more
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {rooms.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <DoorOpen size={48} className="mx-auto mb-4 opacity-50" />
          <p>No rooms configured</p>
        </div>
      )}
    </div>
  );
}

export default Rooms;
