
import React from 'react';
import { Unit, Lesson } from '../types';

interface Props {
  units: Unit[];
  onStartLesson: (lesson: Lesson) => void;
}

const Courses: React.FC<Props> = ({ units, onStartLesson }) => {
  return (
    <div className="p-4 md:p-10 max-w-4xl mx-auto space-y-6">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-black text-slate-900">Mening Kurslarim</h1>
        <p className="text-slate-500 text-sm">O'quv rejangiz bo'yicha darslarni davom ettiring.</p>
      </header>

      <div className="space-y-10">
        {units.map((unit) => (
          <section key={unit.id} className="relative bg-white/50 p-4 md:p-6 rounded-[32px] border border-slate-100">
            <div className="flex items-center gap-4 mb-6">
               <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black shadow-lg shadow-blue-100 shrink-0 text-sm md:text-base">
                 {unit.id.replace('u', '')}
               </div>
               <div className="flex-1 min-w-0">
                 <h2 className="text-lg md:text-xl font-bold text-slate-900 leading-tight truncate">{unit.title}</h2>
                 <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-wider">{unit.lessons.length} dars • {unit.progress}% yakunlandi</p>
               </div>
               <div className="hidden sm:block text-right">
                  <div className="text-[10px] font-bold text-slate-300 uppercase mb-1">Progress</div>
                  <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600" style={{ width: `${unit.progress}%` }}></div>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3">
              {unit.lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  disabled={lesson.status === 'locked'}
                  onClick={() => onStartLesson(lesson)}
                  className={`group p-3 md:p-4 rounded-2xl border transition-all flex items-center gap-3 text-left relative ${
                    lesson.status === 'locked' 
                      ? 'border-slate-50 bg-slate-50 opacity-40 cursor-not-allowed' 
                      : lesson.status === 'completed'
                        ? 'border-green-100 bg-white hover:border-green-200'
                        : 'border-blue-100 bg-white hover:border-blue-300 shadow-sm'
                  }`}
                >
                  <div className={`w-8 h-8 md:w-10 md:h-10 shrink-0 rounded-xl flex items-center justify-center text-sm ${
                    lesson.status === 'locked' ? 'bg-slate-200 text-slate-500' : lesson.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {lesson.status === 'locked' ? '🔒' : lesson.status === 'completed' ? '✓' : lesson.type === 'video' ? '▶️' : '▶'}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className={`font-bold text-sm truncate ${lesson.status === 'locked' ? 'text-slate-400' : 'text-slate-900'}`}>{lesson.title}</h3>
                    <p className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                      {lesson.type === 'video' ? 'Video' : 'Slayd'} {lesson.duration && `• ${lesson.duration}`}
                    </p>
                  </div>

                  {lesson.status === 'active' && (
                    <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse shrink-0"></div>
                  )}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Courses;
