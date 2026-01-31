
import React from 'react';
import { Lesson } from '../types';

interface Props {
  lesson: Lesson;
  onFinish: () => void;
}

const VideoLessonPage: React.FC<Props> = ({ lesson, onFinish }) => {

  return (
    <div className="h-[100dvh] bg-slate-900 flex flex-col overflow-hidden">
      {/* Sticky Header */}
      <header className="p-4 flex items-center justify-between bg-slate-900 text-white z-30 shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onFinish} className="p-2 text-white/50 hover:text-white transition bg-white/10 rounded-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <div>
            <h1 className="text-sm font-bold truncate max-w-[150px] md:max-w-xs">{lesson.title}</h1>
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">{lesson.duration || 'Video'}</p>
          </div>
        </div>
        <button onClick={onFinish} className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold text-xs hover:bg-blue-700 transition">
          Yakunlash
        </button>
      </header>

      {/* Video Content Area */}
      <div className="w-full bg-black aspect-video flex items-center justify-center shrink-0">
        {lesson.videoUrl ? (
          <video 
            controls 
            className="w-full h-full object-contain"
            src={lesson.videoUrl}
            poster="https://picsum.photos/seed/korean_video/1280/720"
          />
        ) : (
          <div className="text-white text-center p-8">
            <p className="text-lg font-bold">Video yuklanmoqda...</p>
          </div>
        )}
      </div>

      {/* Info Area - Scrollable */}
      <main className="flex-1 bg-white rounded-t-3xl overflow-y-auto mt-[-20px] relative z-20 shadow-2xl">
        <div className="p-6 md:p-8 max-w-3xl mx-auto space-y-8 pb-10">
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Dars haqida</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {lesson.summary || "Ushbu video darslikda biz koreys tilidagi asosiy grammatik qoidalarni va yangi so'zlarni ko'rib chiqamiz."}
            </p>
          </section>

          <div className="grid grid-cols-2 gap-3">
             <button className="p-4 border border-slate-100 rounded-2xl flex items-center gap-3 text-left">
                <span className="text-xl">📝</span>
                <span className="text-xs font-bold text-slate-800 leading-tight">Dars Testi</span>
             </button>
             <button className="p-4 border border-slate-100 rounded-2xl flex items-center gap-3 text-left">
                <span className="text-xl">📄</span>
                <span className="text-xs font-bold text-slate-800 leading-tight">Materiallar</span>
             </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VideoLessonPage;
