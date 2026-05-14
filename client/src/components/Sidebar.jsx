import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Gamepad2, Layers, BookOpen, Trophy, Award, Settings, HelpCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Quiz', icon: <Gamepad2 size={20} />, path: '/quiz' },
    { name: 'Levels', icon: <Layers size={20} />, path: '/levels' },
    { name: 'Review', icon: <BookOpen size={20} />, path: '/review' },
    { name: 'Badges', icon: <Award size={20} />, path: '/badges' },
    { name: 'Leaderboard', icon: <Trophy size={20} />, path: '/leaderboard' },
  ];

  return (
    <div className="w-64 h-screen bg-aws-dark text-white flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-aws-orange rounded flex items-center justify-center font-bold text-xl">A</div>
        <h1 className="text-lg font-bold tracking-tight">AWS Study Game</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-gray-700 space-y-2">
        <NavLink to="/settings" className="sidebar-link hover:bg-gray-700">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
        <NavLink to="/help" className="sidebar-link hover:bg-gray-700">
          <HelpCircle size={20} />
          <span>Help Center</span>
        </NavLink>
        <button 
          onClick={handleLogout}
          className="w-full sidebar-link hover:bg-red-600 hover:text-white"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
