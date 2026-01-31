
import React from 'react';
import { UserStats } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  stats: UserStats;
}

const Profile: React.FC<Props> = ({ stats }) => {
  const data = [
    { name: 'Mon', xp: 450 },
    { name: 'Tue', xp: 300 },
    { name: 'Wed', xp: 520 },
    { name: 'Thu', xp: 120 },
    { name: 'Fri', xp: 600 },
    { name: 'Sat', xp: 400 },
    { name: 'Sun', xp: 200 },
  ];

  return (
    <div className="p-6 md:p-10 space-y-8 pb-24 md:pb-10">
      <header className="flex flex-col md:flex-row gap-6 items-center">
        <div className="relative">
          <img src="https://picsum.photos/seed/korean/120/120" className="w-32 h-32 rounded-full border-4 border-white shadow-xl" alt="Profile" />
          <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 border-4 border-white rounded-full"></div>
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-black text-slate-900">Jasur K.</h1>
          <p className="text-slate-500 mb-4">Learning since October 2023 • {stats.level}</p>
          <div className="flex gap-2 justify-center md:justify-start">
             <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">Explorer</span>
             <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">Night Owl</span>
             <span className="bg-amber-100 text-amber-600 px-3 py-1 rounded-full text-xs font-bold">Streak Master</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total XP', val: stats.xp, icon: '⭐' },
          { label: 'Days Streak', val: stats.streak, icon: '🔥' },
          { label: 'Lessons', val: 42, icon: '📖' },
          { label: 'Words', val: 128, icon: '🔤' }
        ].map(item => (
          <div key={item.label} className="bg-white p-6 rounded-3xl border border-slate-100 text-center">
             <div className="text-2xl mb-1">{item.icon}</div>
             <div className="text-2xl font-black text-slate-900">{item.val}</div>
             <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900">Activity This Week</h3>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <YAxis hide />
              <Tooltip 
                cursor={{fill: '#f8fafc'}}
                contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
              />
              <Bar dataKey="xp" radius={[8, 8, 0, 0]} barSize={40}>
                 {data.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={entry.xp > 400 ? '#2563eb' : '#93c5fd'} />
                 ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900">Common Mistakes</h3>
        <div className="space-y-3">
           {[
             { word: '선생님', mistake: 'Incorrect pronunciation of "nim"', frequency: '4 times' },
             { word: '의자', mistake: 'Confusing "ui" with "eo"', frequency: '3 times' }
           ].map((m, i) => (
             <div key={i} className="flex justify-between items-center bg-rose-50 p-4 rounded-2xl border border-rose-100">
                <div>
                   <span className="font-black text-rose-900">{m.word}</span>
                   <p className="text-xs text-rose-600">{m.mistake}</p>
                </div>
                <span className="text-xs font-bold text-rose-400 uppercase">{m.frequency}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
