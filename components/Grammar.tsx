
import React, { useState } from 'react';
import { GrammarPoint } from '../types';

const MOCK_GRAMMAR: GrammarPoint[] = [
  {
    id: 'g1',
    title: 'Topic Particle - 은/는',
    rule: 'Used to indicate the main topic of a sentence.',
    level: 'Beginner',
    examples: [
      { ko: '저는 학생입니다.', en: 'As for me, I am a student.' },
      { ko: '이것은 사과입니다.', en: 'As for this, it is an apple.' }
    ]
  },
  {
    id: 'g2',
    title: 'Subject Particle - 이/가',
    rule: 'Used to emphasize the subject of the sentence.',
    level: 'Beginner',
    examples: [
      { ko: '비가 옵니다.', en: 'It is raining.' },
      { ko: '친구가 옵니다.', en: 'A friend is coming.' }
    ]
  },
  {
    id: 'g3',
    title: 'Object Particle - 을/를',
    rule: 'Used to mark the object that an action happens to.',
    level: 'Beginner',
    examples: [
      { ko: '밥을 먹어요.', en: 'I eat rice.' },
      { ko: '물을 마셔요.', en: 'I drink water.' }
    ]
  }
];

const Grammar: React.FC = () => {
  const [selected, setSelected] = useState<GrammarPoint | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-black text-slate-900">Grammatika Kutubxonasi</h1>
        <p className="text-slate-500 text-sm">Koreys tili qoidalarini sodda va tushunarli o'rganing.</p>
      </header>

      {selected ? (
        <div className="bg-white rounded-[32px] border border-slate-100 p-6 md:p-10 space-y-8 animate-in slide-in-from-right-4 duration-300">
          <button 
            onClick={() => { setSelected(null); setAiAnalysis(null); }}
            className="flex items-center gap-2 text-slate-400 hover:text-blue-600 transition font-bold text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
            Ortga qaytish
          </button>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase">{selected.level}</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900">{selected.title}</h2>
            <p className="text-slate-500 mt-2 text-lg">{selected.rule}</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-slate-900">Misollar:</h3>
            <div className="grid gap-3">
              {selected.examples.map((ex, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl flex justify-between items-center group">
                  <div>
                    <p className="text-xl font-bold text-slate-900">{ex.ko}</p>
                    <p className="text-sm text-slate-400">{ex.en}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {aiAnalysis && (
            <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 relative animate-in fade-in duration-500">
              <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                <span className="text-xl">🤖</span> AI Tahlili
              </h4>
              <p className="text-blue-800 text-sm leading-relaxed whitespace-pre-wrap">{aiAnalysis}</p>
            </div>
          )}
          
          {loading && (
             <div className="flex justify-center p-8">
               <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
             </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MOCK_GRAMMAR.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className="bg-white p-6 rounded-3xl border border-slate-100 hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all text-left group"
            >
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-lg mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                📝
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{item.rule}</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-300 uppercase">{item.level}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Grammar;
