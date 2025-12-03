import { useState, useEffect } from 'react';
import { Server, Wifi, Bell, Moon, Smartphone, Info } from 'lucide-react';
import hc3Client from '../api/hc3Client';

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [systemInfo, setSystemInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSystemInfo = async () => {
      try {
        const info = await hc3Client.getSystemInfo();
        setSystemInfo(info);
      } catch (err) {
        console.error('Failed to fetch system info:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSystemInfo();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Server size={48} className="mx-auto mb-4 text-primary-500 animate-pulse" />
          <p className="text-slate-400">Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      {/* System Information */}
      <div className="bg-slate-800 rounded-lg border border-slate-700">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <Server size={20} className="text-primary-500" />
            <h2 className="font-semibold">System Information</h2>
          </div>
        </div>
        <div className="p-4 space-y-3">
          {systemInfo ? (
            <>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Serial Number</span>
                <span className="font-mono text-sm">{systemInfo.serialNumber}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Platform</span>
                <span>{systemInfo.platform}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Software Version</span>
                <span className="font-mono text-sm">{systemInfo.softVersion}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Temperature Unit</span>
                <span>°{systemInfo.temperatureUnit}</span>
              </div>
            </>
          ) : (
            <p className="text-slate-400 text-center py-4">No system info available</p>
          )}
        </div>
      </div>

      {/* Connection */}
      <div className="bg-slate-800 rounded-lg border border-slate-700">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <Wifi size={20} className="text-primary-500" />
            <h2 className="font-semibold">Connection</h2>
          </div>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Status</span>
            <span className={`px-3 py-1 rounded-full text-sm ${
              systemInfo?.online 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-yellow-500/20 text-yellow-400'
            }`}>
              {systemInfo?.online ? 'Online' : 'Local Mode'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">API Endpoint</span>
            <span className="font-mono text-sm text-slate-500">MCP Server</span>
          </div>
        </div>
      </div>

      {/* App Settings */}
      <div className="bg-slate-800 rounded-lg border border-slate-700">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <Smartphone size={20} className="text-primary-500" />
            <h2 className="font-semibold">App Settings</h2>
          </div>
        </div>
        <div className="p-4 space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bell size={20} className="text-slate-400" />
              <span className="text-slate-400">Notifications</span>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                notifications ? 'bg-primary-500' : 'bg-slate-700'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  notifications ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Moon size={20} className="text-slate-400" />
              <span className="text-slate-400">Dark Mode</span>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                darkMode ? 'bg-primary-500' : 'bg-slate-700'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  darkMode ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="bg-slate-800 rounded-lg border border-slate-700">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <Info size={20} className="text-primary-500" />
            <h2 className="font-semibold">About</h2>
          </div>
        </div>
        <div className="p-4 space-y-3 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">App Version</span>
            <span>1.0.0</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">PWA</span>
            <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs">
              Installable
            </span>
          </div>
          <p className="text-slate-400 pt-3 border-t border-slate-700">
            HC3 Control Center - A Progressive Web App for controlling your Fibaro Home Center 3 system.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Settings;
