
import React, { useState } from 'react';
import { OnboardingData } from '../types';

interface Props {
  onComplete: (data: OnboardingData) => void;
}

const Onboarding: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>({ goal: '', dailyTime: '', level: '' });

  const nextStep = () => setStep(s => s + 1);

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-4xl mb-6">👋</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Welcome to K-Learn</h2>
            <p className="text-slate-600 mb-10 max-w-sm">Let’s personalize your journey to make Korean learning effortless and fun.</p>
            <button 
              onClick={nextStep}
              className="w-full max-w-xs bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition"
            >
              Continue
            </button>
          </div>
        );
      case 2:
        return (
          <div className="w-full max-w-md animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">What's your goal?</h2>
            <p className="text-slate-500 mb-8">This helps us recommend the best content.</p>
            <div className="grid grid-cols-1 gap-4">
              {['Travel', 'Work', 'Exam (TOPIK)', 'Personal Interest'].map(goal => (
                <button
                  key={goal}
                  onClick={() => { setData({ ...data, goal }); nextStep(); }}
                  className={`p-5 rounded-2xl border-2 text-left font-semibold transition ${data.goal === goal ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200'}`}
                >
                  {goal}
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="w-full max-w-md animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Daily time commitment?</h2>
            <p className="text-slate-500 mb-8">Even 5 minutes a day makes a difference.</p>
            <div className="grid grid-cols-1 gap-4">
              {[
                { time: '5 min', label: 'Casual' },
                { time: '10 min', label: 'Regular' },
                { time: '15 min', label: 'Serious' },
                { time: '30+ min', label: 'Intense' }
              ].map(item => (
                <button
                  key={item.time}
                  onClick={() => { setData({ ...data, dailyTime: item.time }); nextStep(); }}
                  className="p-5 rounded-2xl border-2 border-slate-100 bg-white flex justify-between items-center hover:border-slate-200 transition"
                >
                  <span className="font-bold text-slate-800">{item.time}</span>
                  <span className="text-slate-400 text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="w-full max-w-md animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Your current level?</h2>
            <p className="text-slate-500 mb-8">Don't worry, we'll start where you are comfortable.</p>
            <div className="grid grid-cols-1 gap-4">
              {[
                { id: 'beginner', title: 'Complete Beginner', desc: 'I don\'t know Hangeul yet' },
                { id: 'some', title: 'Know some Korean', desc: 'I can read basic characters' },
                { id: 'intermediate', title: 'Intermediate', desc: 'I can hold basic conversations' }
              ].map(level => (
                <button
                  key={level.id}
                  onClick={() => { onComplete({ ...data, level: level.id }); }}
                  className="p-5 rounded-2xl border-2 border-slate-100 bg-white text-left hover:border-slate-200 transition"
                >
                  <div className="font-bold text-slate-800">{level.title}</div>
                  <div className="text-slate-400 text-sm">{level.desc}</div>
                </button>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="absolute top-8 left-0 right-0 px-6">
        <div className="max-w-md mx-auto h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${(step / 4) * 100}%` }}></div>
        </div>
      </div>
      {renderStep()}
    </div>
  );
};

export default Onboarding;
