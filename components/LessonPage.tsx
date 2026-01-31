
import React, { useState } from 'react';
import { Lesson } from '../types';

interface Props {
  lesson: Lesson;
  onFinish: () => void;
}

const LessonPage: React.FC<Props> = ({ lesson, onFinish }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  
  const slide = lesson.content[slideIndex];
  const isLast = slideIndex === lesson.content.length - 1;

  const handleNext = () => {
    if (isLast) onFinish();
    else {
      setSlideIndex(s => s + 1);
    }
  };

  const handleBack = () => {
    if (slideIndex === 0) onFinish();
    else setSlideIndex(s => s - 1);
  };

  const handleSpeak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    window.speechSynthesis.speak(utterance);
  };

  if (!slide) return (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <div>
        <h2 className="text-2xl font-bold mb-4">Dars bo'sh</h2>
        <button onClick={onFinish} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold">Ortga qaytish</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col md:max-w-2xl mx-auto md:shadow-2xl overflow-hidden">
      {/* Header */}
      <header className="p-4 md:p-6 flex items-center gap-4 border-b border-slate-50 shrink-0">
        <button onClick={handleBack} className="p-2 text-slate-400 hover:text-slate-900 transition bg-slate-50 rounded-full">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all duration-500" 
            style={{ width: `${((slideIndex + 1) / lesson.content.length) * 100}%` }}
          ></div>
        </div>
        <button onClick={onFinish} className="p-2 text-slate-400 hover:text-rose-500 transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </header>

      {/* Slide Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-10 text-center space-y-8 md:space-y-12 animate-in zoom-in duration-300 overflow-y-auto">
        <div className="space-y-4 w-full">
           <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs bg-blue-50 px-3 py-1 rounded-full">{slide.type}</span>
           <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight break-words">{slide.korean}</h1>
        </div>

        <div className="space-y-6 w-full flex flex-col items-center">
          <button 
            onClick={() => handleSpeak(slide.korean)}
            className="w-16 h-16 md:w-20 md:h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl md:text-4xl shadow-lg hover:scale-105 active:scale-95 transition-transform"
          >
            🔊
          </button>
          <div className="space-y-1">
            <p className="text-xl md:text-2xl font-bold text-slate-700 italic">{slide.romanization}</p>
            <p className="text-lg md:text-xl text-slate-400 font-medium">{slide.english}</p>
          </div>
        </div>
      </main>

      {/* Footer Action */}
      <footer className="p-6 md:p-8 border-t border-slate-50 shrink-0">
        <button 
          onClick={handleNext}
          className="w-full bg-blue-600 text-white py-4 md:py-5 rounded-2xl text-lg md:text-xl font-bold shadow-xl shadow-blue-100 hover:bg-blue-700 transition transform active:scale-95"
        >
          {isLast ? 'Yakunlash' : 'Davom etish'}
        </button>
      </footer>
    </div>
  );
};

export default LessonPage;
