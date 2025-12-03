import { useState, useEffect } from 'react';
import { Play, Square, Zap, MoreVertical } from 'lucide-react';
import hc3Client from '../api/hc3Client';

function Scenes() {
  const [scenes, setScenes] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [scenesData, roomsData] = await Promise.all([
          hc3Client.getScenes(),
          hc3Client.getRooms(),
        ]);
        setScenes(scenesData);
        setRooms(roomsData);
      } catch (err) {
        console.error('Failed to fetch scenes:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getRoomName = (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    return room ? room.name : 'Unknown Room';
  };

  const startScene = async (sceneId) => {
    try {
      await hc3Client.startScene(sceneId);
      setScenes(prevScenes =>
        prevScenes.map(scene =>
          scene.id === sceneId
            ? { ...scene, isRunning: true }
            : scene
        )
      );
      
      // Check status after a few seconds
      setTimeout(async () => {
        try {
          const updatedScene = await hc3Client.getScene(sceneId);
          setScenes(prevScenes =>
            prevScenes.map(scene =>
              scene.id === sceneId
                ? updatedScene
                : scene
            )
          );
        } catch (err) {
          console.error('Failed to refresh scene status:', err);
        }
      }, 3000);
    } catch (err) {
      console.error('Failed to start scene:', err);
    }
  };

  const stopScene = async (sceneId) => {
    try {
      await hc3Client.stopScene(sceneId);
      setScenes(prevScenes =>
        prevScenes.map(scene =>
          scene.id === sceneId
            ? { ...scene, isRunning: false }
            : scene
        )
      );
    } catch (err) {
      console.error('Failed to stop scene:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Zap size={48} className="mx-auto mb-4 text-primary-500 animate-pulse" />
          <p className="text-slate-400">Loading scenes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6 text-center">
        <p className="text-red-400 mb-2">Failed to load scenes</p>
        <p className="text-sm text-slate-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Scenes</h1>
        <div className="text-sm text-slate-400">
          {scenes.filter(s => s.enabled).length} enabled
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scenes.map(scene => (
          <div
            key={scene.id}
            className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-slate-600 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-lg ${
                  scene.isRunning 
                    ? 'bg-green-500/20' 
                    : 'bg-slate-700'
                }`}>
                  <Zap size={24} className={
                    scene.isRunning ? 'text-green-400' : 'text-slate-400'
                  } />
                </div>
                <div>
                  <h3 className="font-semibold">{scene.name}</h3>
                  <p className="text-sm text-slate-400">{getRoomName(scene.roomId)}</p>
                </div>
              </div>
              
              <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                <MoreVertical size={20} className="text-slate-400" />
              </button>
            </div>

            {/* Scene Status */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Status</span>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  scene.isRunning
                    ? 'bg-green-500/20 text-green-400 animate-pulse'
                    : scene.enabled
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'bg-slate-700 text-slate-400'
                }`}>
                  {scene.isRunning ? 'Running' : scene.enabled ? 'Ready' : 'Disabled'}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                {!scene.isRunning ? (
                  <button
                    onClick={() => startScene(scene.id)}
                    disabled={!scene.enabled}
                    className="flex-1 flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 disabled:bg-slate-700 disabled:text-slate-500 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Play size={16} />
                    Start
                  </button>
                ) : (
                  <button
                    onClick={() => stopScene(scene.id)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Square size={16} />
                    Stop
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {scenes.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <Zap size={48} className="mx-auto mb-4 opacity-50" />
          <p>No scenes configured</p>
        </div>
      )}
    </div>
  );
}

export default Scenes;
