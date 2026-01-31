
import React from 'react';
import { UserStats } from '../types';

interface Props {
  stats: UserStats;
  onStartLesson: () => void;
}

const Dashboard: React.FC<Props> = ({ stats, onStartLesson }) => {
  return (
    <div className="p-6 md:p-10 space-y-8 pb-24 md:pb-10">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Annyeong! 👋</h1>
          <p className="text-slate-500">Ready for your daily Korean session?</p>
        </div>
        <div className="flex gap-4">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your XP</span>
            <span className="text-xl font-black text-blue-600">{stats.xp}</span>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-2xl">🔥</div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{stats.streak} Days</div>
            <div className="text-sm text-slate-400">Current Streak</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl">🏆</div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{stats.level}</div>
            <div className="text-sm text-slate-400">Current Rank</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-2xl">⚡</div>
          <div className="flex-1">
            <div className="flex justify-between items-end mb-1">
              <span className="text-2xl font-bold text-slate-900">{stats.progress}%</span>
              <span className="text-xs text-slate-400">Goal: 100%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-green-500" style={{ width: `${stats.progress}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Task Card */}
      <div className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-200">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">Today's Daily Plan</h2>
          <p className="text-blue-100 mb-6 max-w-sm">Complete your curated path to keep your streak alive and earn double XP!</p>
          
          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full border-2 border-blue-400 flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
              <span>New Lesson: Polite Particles</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full border-2 border-blue-400"></div>
              <span className="text-blue-200">5 Flashcard Reviews</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full border-2 border-blue-400"></div>
              <span className="text-blue-200">1 Quiz Challenge</span>
            </div>
          </div>

          <button 
            onClick={onStartLesson}
            className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition shadow-lg"
          >
            Start Now
          </button>
        </div>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500 rounded-full opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 right-10 text-9xl opacity-10 font-black">KR</div>
      </div>

      {/* Skill Progress */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900">Skill Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(stats.skills).map(([skill, val]) => (
            <div key={skill} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="capitalize font-bold text-slate-700">{skill}</span>
                <span className="text-slate-400 font-semibold">{val}%</span>
              </div>
              <div className="h-3 bg-slate-50 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${skill === 'vocabulary' ? 'bg-indigo-500' : skill === 'reading' ? 'bg-rose-500' : skill === 'speaking' ? 'bg-amber-500' : 'bg-sky-500'}`} 
                  style={{ width: `${val}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
