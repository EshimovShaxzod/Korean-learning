
import React, { useState, useEffect } from 'react';
import { AppView, UserStats, OnboardingData, Unit, Lesson } from './types';
import { INITIAL_USER_STATS, MOCK_UNITS } from './constants';
import LandingPage from './components/LandingPage';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import Courses from './components/Courses';
import Grammar from './components/Grammar';
import LessonPage from './components/LessonPage';
import VideoLessonPage from './components/VideoLessonPage';
import Games from './components/Games';
import Practice from './components/Practice';
import Profile from './components/Profile';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('landing');
  const [userStats, setUserStats] = useState<UserStats>(INITIAL_USER_STATS);
  const [onboarding, setOnboarding] = useState<OnboardingData>({ goal: '', dailyTime: '', level: '' });
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('klearn_onboarding');
    if (saved) setOnboarding(JSON.parse(saved));
  }, []);

  const handleStartOnboarding = () => setView('onboarding');
  const handleOnboardingComplete = (data: OnboardingData) => {
    setOnboarding(data);
    localStorage.setItem('klearn_onboarding', JSON.stringify(data));
    setView('dashboard');
  };

  const handleStartLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setView(lesson.type === 'video' ? 'video-lesson' : 'lesson');
  };

  const renderContent = () => {
    switch (view) {
      case 'landing': return <LandingPage onStart={handleStartOnboarding} />;
      case 'onboarding': return <Onboarding onComplete={handleOnboardingComplete} />;
      case 'dashboard': return <Dashboard stats={userStats} onStartLesson={() => handleStartLesson(MOCK_UNITS[1].lessons[0])} />;
      case 'courses': return <Courses units={MOCK_UNITS} onStartLesson={handleStartLesson} />;
      case 'grammar': return <Grammar />;
      case 'lesson': return activeLesson ? <LessonPage lesson={activeLesson} onFinish={() => setView('courses')} /> : null;
      case 'video-lesson': return activeLesson ? <VideoLessonPage lesson={activeLesson} onFinish={() => setView('courses')} /> : null;
      case 'games': return <Games onComplete={(xp) => setUserStats(prev => ({...prev, xp: prev.xp + xp}))} />;
      case 'practice': return <Practice />;
      case 'profile': return <Profile stats={userStats} />;
      default: return <Dashboard stats={userStats} onStartLesson={() => {}} />;
    }
  };

  const isFullscreenView = ['landing', 'onboarding', 'lesson', 'video-lesson'].includes(view);

  return (
    <div className="h-[100dvh] bg-slate-50 flex flex-col md:flex-row overflow-hidden">
      {!isFullscreenView && <Sidebar currentView={view} setView={setView} />}
      
      <main className={`flex-1 overflow-y-auto ${!isFullscreenView ? 'pb-24 md:pb-0' : ''} ${view === 'lesson' || view === 'video-lesson' ? '' : 'w-full'}`}>
        <div className={!isFullscreenView ? "max-w-5xl mx-auto" : ""}>
          {renderContent()}
        </div>
      </main>
      
      {/* Mobile Bottom Nav */}
      {!isFullscreenView && (
        <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 flex justify-around p-1 md:hidden z-40">
          {[
            { id: 'dashboard', label: 'Asosiy', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
            { id: 'courses', label: 'Kurslar', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
            { id: 'grammar', label: 'Grammatika', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
            { id: 'games', label: 'O\'yinlar', icon: 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z' },
            { id: 'profile', label: 'Profil', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setView(item.id as AppView)} 
              className={`flex flex-col items-center gap-0.5 p-2 rounded-xl flex-1 transition-all ${view === item.id ? 'text-blue-600 bg-blue-50' : 'text-slate-400'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}/></svg>
              <span className="text-[9px] font-bold">{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
