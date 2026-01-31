
import { Unit, Flashcard } from './types';

export const INITIAL_USER_STATS = {
  level: 'A1 Beginner',
  xp: 1250,
  streak: 5,
  progress: 35,
  skills: {
    listening: 45,
    reading: 60,
    speaking: 20,
    vocabulary: 55,
  }
};

export const MOCK_UNITS: Unit[] = [
  {
    id: 'u1',
    title: 'Hangeul Basics',
    description: 'Master the Korean alphabet and basic sounds.',
    progress: 100,
    lessons: [
      { id: 'l1', title: 'Vowels 1', status: 'completed', type: 'slides', content: [] },
      { id: 'l2', title: 'Consonants 1', status: 'completed', type: 'slides', content: [] },
      { id: 'l3', title: 'Hangeul History', status: 'completed', type: 'video', duration: '4:30', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', summary: 'Learn about the creation of the Korean alphabet by King Sejong the Great.', content: [] },
    ]
  },
  {
    id: 'u2',
    title: 'Greetings & Introductions',
    description: 'Learn how to say hello and introduce yourself.',
    progress: 40,
    lessons: [
      { id: 'l4', title: 'Modern Greetings', status: 'completed', type: 'video', duration: '6:15', videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', summary: 'Daily greetings used in modern Korea and the difference between formal and informal speech.', content: [] },
      { id: 'l5', title: 'Introducing Yourself', status: 'active', type: 'slides', content: [
        { korean: '안녕하세요', romanization: 'Annyeong-haseyo', english: 'Hello', type: 'intro' },
        { korean: '저는 학생입니다', romanization: 'Jeoneun haksaeng-imnida', english: 'I am a student', type: 'example' },
        { korean: '만나서 반갑습니다', romanization: 'Mannaseo bangapseumnida', english: 'Nice to meet you', type: 'intro' },
      ] },
      { id: 'l6', title: 'Honorifics in Action', status: 'locked', type: 'video', duration: '8:45', content: [] },
    ]
  }
];

export const MOCK_FLASHCARDS: Flashcard[] = [
  { id: 'f1', front: '사과', back: 'Apple', romanization: 'Sagwa', category: 'Food' },
  { id: 'f2', front: '물', back: 'Water', romanization: 'Mul', category: 'Food' },
  { id: 'f3', front: '학교', back: 'School', romanization: 'Hakgyo', category: 'Places' },
  { id: 'f4', front: '친구', back: 'Friend', romanization: 'Chingu', category: 'People' },
  { id: 'f5', front: '책', back: 'Book', romanization: 'Chaek', category: 'Objects' },
];
