
export type AppView = 'landing' | 'onboarding' | 'dashboard' | 'courses' | 'grammar' | 'lesson' | 'games' | 'practice' | 'profile' | 'video-lesson';

export interface UserStats {
  level: string;
  xp: number;
  streak: number;
  progress: number;
  skills: {
    listening: number;
    reading: number;
    speaking: number;
    vocabulary: number;
  }
}

export interface OnboardingData {
  goal: string;
  dailyTime: string;
  level: string;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  progress: number;
}

export interface Lesson {
  id: string;
  title: string;
  status: 'locked' | 'active' | 'completed';
  type: 'slides' | 'video';
  duration?: string;
  videoUrl?: string;
  summary?: string;
  content: LessonSlide[];
}

export interface LessonSlide {
  korean: string;
  romanization: string;
  english: string;
  audioUrl?: string;
  type: 'intro' | 'example' | 'quiz';
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  romanization: string;
  category: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  rule: string;
  level: string;
  examples: { ko: string; en: string }[];
}
