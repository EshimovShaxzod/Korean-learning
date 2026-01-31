
import React from 'react';

interface Props {
  onStart: () => void;
}

const LandingPage: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 py-4 flex justify-between items-center border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">K</div>
          <span className="text-xl font-bold tracking-tight text-slate-900">K-Learn</span>
        </div>
        <button className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition">Log In</button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-4xl mx-auto">
        <div className="mb-8 p-4 bg-blue-50 rounded-full inline-block">
          <span className="text-4xl">🇰🇷</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
          Koreys tilini oson va <span className="text-blue-600">tushunarli</span> o‘rgan
        </h1>
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl">
          Learn Korean with science-backed methods, fun games, and interactive lessons tailored just for you.
        </p>
        
        <button 
          onClick={onStart}
          className="bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all transform hover:scale-105 active:scale-95 w-full md:w-auto"
        >
          Start Learning Free
        </button>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full text-left">
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-2xl mb-3">⏱️</div>
            <h3 className="font-bold text-lg mb-2">Short Lessons</h3>
            <p className="text-slate-500 text-sm">Perfectly sized for busy people. 5 minutes is all you need.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-2xl mb-3">🎮</div>
            <h3 className="font-bold text-lg mb-2">Games & Practice</h3>
            <p className="text-slate-500 text-sm">Play games to reinforce your vocabulary and speaking.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-2xl mb-3">📈</div>
            <h3 className="font-bold text-lg mb-2">Track Progress</h3>
            <p className="text-slate-500 text-sm">See your Korean skills improve with detailed analytics.</p>
          </div>
        </div>
      </div>

      <footer className="py-8 px-6 text-center text-slate-400 text-sm border-t border-slate-100">
        <div className="flex justify-center gap-6 mb-4">
          <button className="hover:text-blue-600">About</button>
          <button className="hover:text-blue-600">Contact</button>
          <button className="hover:text-blue-600">Terms</button>
        </div>
        <p>&copy; 2024 K-Learn Platform. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
