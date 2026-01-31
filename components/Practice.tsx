
import React, { useState } from 'react';
import { MOCK_FLASHCARDS } from '../constants';

const Practice: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const card = MOCK_FLASHCARDS[index];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setIndex(i => (i + 1) % MOCK_FLASHCARDS.length);
    }, 150);
  };

  return (
    <div className="p-6 md:p-10 space-y-8 flex flex-col items-center pb-24 md:pb-10">
      <header className="w-full">
        <h1 className="text-3xl font-extrabold text-slate-900">Vocabulary Flashcards</h1>
        <p className="text-slate-500">Master new words through space-repetition.</p>
      </header>

      <div className="w-full max-w-md perspective-1000">
        <div 
          onClick={() => setIsFlipped(!isFlipped)}
          className={`relative h-96 w-full cursor-pointer transition-all duration-500 transform-style-3d shadow-xl rounded-3xl ${isFlipped ? 'rotate-y-180' : ''}`}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-white border-2 border-slate-100 rounded-3xl flex flex-col items-center justify-center p-8 text-center">
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase mb-8">{card.category}</span>
            <div className="text-7xl font-black text-slate-900 mb-4">{card.front}</div>
            <div className="text-xl text-slate-400 italic mb-10">{card.romanization}</div>
            <p className="text-sm text-slate-400 font-medium animate-pulse">Tap to reveal meaning</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden bg-blue-600 rotate-y-180 rounded-3xl flex flex-col items-center justify-center p-8 text-center text-white">
            <div className="text-5xl font-black mb-12">{card.back}</div>
            <div className="grid grid-cols-2 gap-4 w-full">
               <button className="bg-white/20 hover:bg-white/30 p-4 rounded-2xl font-bold transition">Hard</button>
               <button className="bg-white/20 hover:bg-white/30 p-4 rounded-2xl font-bold transition">Easy</button>
            </div>
            <p className="mt-8 text-sm text-blue-200">Confidence Rating</p>
          </div>
        </div>
      </div>

      <div className="flex gap-4 w-full max-w-md">
        <button 
          onClick={() => setIndex(i => (i - 1 + MOCK_FLASHCARDS.length) % MOCK_FLASHCARDS.length)}
          className="flex-1 bg-white border border-slate-200 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-50 transition"
        >
          Previous
        </button>
        <button 
          onClick={handleNext}
          className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition"
        >
          Next Word
        </button>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default Practice;
