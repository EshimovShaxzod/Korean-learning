
import React from 'react';
import { AppView } from '../types';

interface Props {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<Props> = ({ currentView, setView }) => {
  const menuItems = [
    { id: 'dashboard' as AppView, label: 'Dashboard', icon: '🏠' },
    { id: 'courses' as AppView, label: 'Courses', icon: '📚' },
    { id: 'grammar' as AppView, label: 'Grammar', icon: '📝' },
    { id: 'games' as AppView, label: 'Games', icon: '🎮' },
    { id: 'practice' as AppView, label: 'Practice', icon: '⚡' },
    { id: 'profile' as AppView, label: 'Profile', icon: '👤' },
  ];

  return (
    <div className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0 p-6 shrink-0">
      <div className="flex items-center gap-3 mb-10 px-2 cursor-pointer" onClick={() => setView('dashboard')}>
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-100">K</div>
        <span className="text-2xl font-black tracking-tight text-slate-900">K-Learn</span>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all ${
              currentView === item.id 
                ? 'bg-blue-50 text-blue-600 shadow-sm' 
                : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="pt-6 border-t border-slate-100">
        <div className="bg-slate-50 p-4 rounded-2xl">
          <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Haftalik Maqsad</p>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold text-slate-700">4/7 kun</span>
            <span className="text-[10px] text-blue-600 font-bold tracking-tighter">Zo'r ketyapsiz!</span>
          </div>
          <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[57%]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
