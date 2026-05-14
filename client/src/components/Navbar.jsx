import React from 'react';
import { Bell, User, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 text-aws-dark">
          <Zap size={20} className="text-aws-orange fill-aws-orange" />
          <span className="font-bold">Lvl {user?.level || 1}</span>
        </div>
        <div className="h-4 w-px bg-gray-200"></div>
        <div className="flex items-center gap-2 text-aws-dark">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Current Score</span>
          <span className="font-bold text-lg">{user?.score || 0}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="p-2 text-gray-400 hover:text-aws-orange transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="text-right">
            <p className="text-sm font-bold text-aws-dark leading-none">{user?.username}</p>
            <p className="text-xs text-gray-500 mt-1 uppercase font-semibold">Cloud Practitioner</p>
          </div>
          <div className="w-10 h-10 bg-aws-blue rounded-full flex items-center justify-center text-white font-bold border-2 border-aws-blue shadow-sm overflow-hidden">
            <User size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
