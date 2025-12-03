import { Outlet, NavLink } from 'react-router-dom';
import { Home, Lightbulb, Play, DoorOpen, Settings } from 'lucide-react';

function Layout() {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/devices', icon: Lightbulb, label: 'Devices' },
    { to: '/scenes', icon: Play, label: 'Scenes' },
    { to: '/rooms', icon: DoorOpen, label: 'Rooms' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-primary-500">HC3 Control Center</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 pb-24">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 z-50">
        <div className="container mx-auto px-2">
          <div className="flex justify-around">
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center py-3 px-4 transition-colors ${
                    isActive
                      ? 'text-primary-500'
                      : 'text-slate-400 hover:text-slate-200'
                  }`
                }
              >
                <Icon size={24} />
                <span className="text-xs mt-1">{label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Layout;
