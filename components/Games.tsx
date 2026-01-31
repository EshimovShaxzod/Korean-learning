
import React, { useState, useEffect } from 'react';

interface Question {
  q: string;
  opts: string[];
  correct: string;
}

interface Props {
  onComplete: (xp: number) => void;
}

const Games: React.FC<Props> = ({ onComplete }) => {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const gameList = [
    { id: 'match', title: 'So\'z topish', icon: '🧩', xp: 50, time: '2m', color: 'bg-indigo-500' },
    { id: 'quiz', title: 'Tezkor Quiz', icon: '⚡', xp: 100, time: '5m', color: 'bg-rose-500' },
  ];

  const questions: Question[] = [
    { q: '사과', opts: ['Olma', 'Suv', 'Non', 'Mushuk'], correct: 'Olma' },
    { q: '물', opts: ['Sut', 'Choy', 'Suv', 'Sharbat'], correct: 'Suv' },
    { q: '학교', opts: ['Bog\'cha', 'Maktab', 'Universitet', 'Kasalxona'], correct: 'Maktab' },
    { q: '우유', opts: ['Suv', 'Sut', 'Kofe', 'Choy'], correct: 'Sut' },
    { q: '친구', opts: ['Oila', 'Dushman', 'Usta', 'Do\'st'], correct: 'Do\'st' },
  ];

  const handleAnswer = (opt: string) => {
    if (feedback) return;
    
    if (opt === questions[qIndex].correct) {
      setScore(s => s + 20);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      if (qIndex < questions.length - 1) {
        setQIndex(qIndex + 1);
      } else {
        setIsFinished(true);
        onComplete(score + (opt === questions[qIndex].correct ? 20 : 0));
      }
    }, 800);
  };

  const resetGame = () => {
    setActiveGame(null);
    setQIndex(0);
    setScore(0);
    setIsFinished(false);
    setFeedback(null);
  };

  if (activeGame) {
    if (isFinished) {
      return (
        <div className="fixed inset-0 z-[70] bg-white flex flex-col items-center justify-center p-6 animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-5xl mb-6">🏆</div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Ajoyib!</h2>
          <p className="text-slate-500 mb-8 text-center">Siz darsni yakunladingiz va tajriba ballariga ega bo'ldingiz.</p>
          
          <div className="bg-slate-50 p-6 rounded-3xl w-full max-w-xs space-y-4 mb-8">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-400">Hisob:</span>
              <span className="font-black text-slate-900 text-2xl">{score}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-400">Bonus XP:</span>
              <span className="font-black text-blue-600 text-2xl">+{score / 2}</span>
            </div>
          </div>

          <button 
            onClick={resetGame}
            className="w-full max-w-xs bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-blue-100 hover:bg-blue-700 transition active:scale-95"
          >
            Bosh sahifaga qaytish
          </button>
        </div>
      );
    }

    return (
      <div className="fixed inset-0 z-[60] bg-slate-50 flex flex-col h-[100dvh] overflow-hidden">
        <header className="p-4 flex justify-between items-center bg-white border-b border-slate-100 shrink-0">
           <button onClick={resetGame} className="p-2 text-slate-400 hover:text-slate-900 rounded-full">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
           </button>
           <div className="flex flex-col items-center">
              <span className="text-[10px] font-black text-slate-300 uppercase leading-none">Savol</span>
              <span className="text-lg font-black text-slate-900">{qIndex + 1} / {questions.length}</span>
           </div>
           <div className="text-right">
             <span className="text-[10px] font-black text-slate-300 uppercase block leading-none">XP</span>
             <span className="text-lg font-black text-blue-600">{score}</span>
           </div>
        </header>
        
        <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
           <div className={`w-full max-w-xl bg-white p-6 md:p-10 rounded-[40px] shadow-2xl shadow-slate-200/50 space-y-8 md:space-y-12 transition-all duration-300 ${feedback === 'correct' ? 'ring-4 ring-green-500' : feedback === 'wrong' ? 'ring-4 ring-red-500' : ''}`}>
              <div className="space-y-3 text-center">
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Ma'nosini toping:</h2>
                <div className="text-7xl md:text-8xl font-black text-slate-900 tracking-tighter animate-in slide-in-from-top-4">
                  {questions[qIndex].q}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 w-full">
                {questions[qIndex].opts.map((opt) => (
                  <button 
                    key={opt}
                    onClick={() => handleAnswer(opt)}
                    className={`aspect-[1.5/1] md:aspect-video flex items-center justify-center p-4 border-2 rounded-2xl md:rounded-3xl font-bold text-lg md:text-2xl transition shadow-sm active:scale-95 ${
                      feedback === 'correct' && opt === questions[qIndex].correct ? 'bg-green-500 border-green-500 text-white' : 
                      feedback === 'wrong' && opt !== questions[qIndex].correct ? 'opacity-50 border-slate-100' : 'border-slate-100 bg-white hover:border-blue-500 hover:text-blue-600'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
           </div>
        </main>

        <footer className="p-6 md:p-10 max-w-xl mx-auto w-full shrink-0">
           <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-500" 
                style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}
              ></div>
           </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900">O'yinlar</h1>
        <p className="text-slate-500 text-sm">O'rganganlaringizni o'yin orqali mustahkamlang.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {gameList.map((game) => (
          <button
            key={game.id}
            onClick={() => setActiveGame(game.id)}
            className="group relative overflow-hidden bg-white rounded-3xl p-5 md:p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left flex flex-col"
          >
            <div className={`w-10 h-10 md:w-12 md:h-12 ${game.color} rounded-2xl flex items-center justify-center text-lg md:text-xl text-white mb-4 md:mb-6 group-hover:scale-110 transition shadow-lg`}>
              {game.icon}
            </div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-1">{game.title}</h3>
            <div className="flex gap-3 items-center mt-auto">
              <span className="text-[10px] md:text-xs font-bold text-blue-600 uppercase tracking-tighter">+{game.xp} XP</span>
              <span className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase tracking-widest">{game.time}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[32px] p-6 md:p-10 text-white relative overflow-hidden group">
        <div className="relative z-10 max-w-sm">
          <h2 className="text-xl font-bold mb-2">Haftalik Musobaqa 🏆</h2>
          <p className="text-slate-400 text-sm">Reytingda yuqori o'rinlarni egallang va maxsus sovg'alarga ega bo'ling!</p>
          <button className="mt-6 bg-blue-600 text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-blue-700 transition transform active:scale-95">Qatnashish</button>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
           <svg className="w-24 h-24 md:w-40 md:h-40" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
      </div>
    </div>
  );
};

export default Games;
