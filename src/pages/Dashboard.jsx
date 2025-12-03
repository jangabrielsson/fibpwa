import { useState, useEffect } from 'react';
import { Cloud, Droplets, Wind, Thermometer, Sun, Moon, Activity } from 'lucide-react';
import hc3Client from '../api/hc3Client';

function Dashboard() {
  const [systemInfo, setSystemInfo] = useState(null);
  const [weather, setWeather] = useState(null);
  const [stats, setStats] = useState({
    activeDevices: 0,
    totalDevices: 0,
    runningScenes: 0,
    totalScenes: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [info, weatherData, context] = await Promise.all([
          hc3Client.getSystemInfo(),
          hc3Client.getWeather(),
          hc3Client.getSystemContext(),
        ]);
        
        setSystemInfo(info);
        setWeather(weatherData);
        setStats({
          activeDevices: context.device_count || 0,
          totalDevices: context.device_count || 0,
          runningScenes: 0,
          totalScenes: context.scene_count || 0,
        });
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const isDaytime = () => {
    const now = new Date();
    const sunrise = systemInfo.sunriseHour.split(':');
    const sunset = systemInfo.sunsetHour.split(':');
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    const sunriseTime = parseInt(sunrise[0]) * 60 + parseInt(sunrise[1]);
    const sunsetTime = parseInt(sunset[0]) * 60 + parseInt(sunset[1]);
    const currentTime = currentHour * 60 + currentMinute;
    
    return currentTime >= sunriseTime && currentTime <= sunsetTime;
  };

  const getWeatherIcon = (condition) => {
    return <Cloud size={48} className="text-slate-400" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Activity size={48} className="mx-auto mb-4 text-primary-500 animate-pulse" />
          <p className="text-slate-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6 text-center">
        <p className="text-red-400 mb-2">Failed to load dashboard</p>
        <p className="text-sm text-slate-400">{error}</p>
      </div>
    );
  }

  if (!systemInfo || !weather) return null;

  return (
    <div className="space-y-6">
      {/* System Status */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">System Status</h2>
          <div className={`px-3 py-1 rounded-full text-sm ${
            systemInfo.online ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
          }`}>
            {systemInfo.online ? 'Online' : 'Local'}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-400">Serial Number</p>
            <p className="font-mono">{systemInfo.serialNumber}</p>
          </div>
          <div>
            <p className="text-slate-400">Version</p>
            <p className="font-mono">{systemInfo.softVersion}</p>
          </div>
          <div>
            <p className="text-slate-400">Platform</p>
            <p>{systemInfo.platform}</p>
          </div>
          <div>
            <p className="text-slate-400">Temperature Unit</p>
            <p>°{systemInfo.temperatureUnit}</p>
          </div>
        </div>
      </div>

      {/* Weather */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg p-6 border border-blue-700">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2">Current Weather</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold">{weather.Temperature}°</span>
              <span className="text-xl text-blue-200">{weather.TemperatureUnit}</span>
            </div>
            <p className="text-blue-200 capitalize mt-2">{weather.WeatherCondition}</p>
          </div>
          <div>
            {getWeatherIcon(weather.WeatherCondition)}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
          <div className="flex items-center gap-2">
            <Droplets size={20} className="text-blue-200" />
            <div>
              <p className="text-blue-200">Humidity</p>
              <p className="font-semibold">{weather.Humidity}%</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Wind size={20} className="text-blue-200" />
            <div>
              <p className="text-blue-200">Wind</p>
              <p className="font-semibold">{weather.Wind} {weather.WindUnit}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <Activity size={24} className="text-primary-500" />
            <span className="text-3xl font-bold">{stats.activeDevices}</span>
          </div>
          <p className="text-slate-400 text-sm">Active Devices</p>
          <p className="text-slate-500 text-xs mt-1">of {stats.totalDevices} total</p>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <Activity size={24} className="text-green-500" />
            <span className="text-3xl font-bold">{stats.runningScenes}</span>
          </div>
          <p className="text-slate-400 text-sm">Running Scenes</p>
          <p className="text-slate-500 text-xs mt-1">of {stats.totalScenes} total</p>
        </div>
      </div>

      {/* Sun Times */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h2 className="text-xl font-semibold mb-4">Sun Schedule</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <Sun size={32} className="text-yellow-400" />
            <div>
              <p className="text-slate-400 text-sm">Sunrise</p>
              <p className="text-lg font-semibold">{systemInfo.sunriseHour}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Moon size={32} className="text-blue-400" />
            <div>
              <p className="text-slate-400 text-sm">Sunset</p>
              <p className="text-lg font-semibold">{systemInfo.sunsetHour}</p>
            </div>
          </div>
        </div>
        <div className="mt-4 p-3 bg-slate-700/50 rounded-lg">
          <p className="text-sm text-center">
            Currently: <span className="font-semibold text-primary-500">
              {isDaytime() ? 'Daytime' : 'Nighttime'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
