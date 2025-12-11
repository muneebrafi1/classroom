import { DailySchedule, Exam, Announcement, Task, AppConfig } from './types';

// Helper to generate IDs
export const uid = () => Math.random().toString(36).substr(2, 9);

export const WEEKLY_TIMETABLE: DailySchedule[] = [
  {
    day: 'Tuesday',
    classes: [
      { id: uid(), subject: 'ICT (Theory)', timeStart: '08:30', timeEnd: '10:00', room: 'N-24', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
      { id: uid(), subject: 'Calculus I', timeStart: '10:00', timeEnd: '11:30', room: 'N-9', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' },
      { id: uid(), subject: 'Functional English', timeStart: '14:30', timeEnd: '16:00', room: 'N-15', color: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200' },
      { id: uid(), subject: 'Basic Mathematics', timeStart: '16:00', timeEnd: '17:30', room: 'N-4', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
    ]
  },
  {
    day: 'Wednesday',
    classes: [
      { id: uid(), subject: 'ICT Lab', timeStart: '08:30', timeEnd: '11:30', room: 'Lab-D', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
      { id: uid(), subject: 'Functional English', timeStart: '11:30', timeEnd: '13:00', room: 'N-7', color: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200' },
      { id: uid(), subject: 'Islamic Studies', timeStart: '13:30', timeEnd: '15:00', room: 'N-6', color: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200' },
      { id: uid(), subject: 'German Language', timeStart: '15:30', timeEnd: '17:00', room: 'N-22', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
    ]
  },
  {
    day: 'Thursday',
    classes: [
      { id: uid(), subject: 'ICT (Theory)', timeStart: '09:30', timeEnd: '11:00', room: 'N-14', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
      { id: uid(), subject: 'Calculus I', timeStart: '13:00', timeEnd: '14:30', room: 'N-7', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' },
      { id: uid(), subject: 'Basic Mathematics', timeStart: '16:00', timeEnd: '17:30', room: 'N-6', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
    ]
  },
  {
    day: 'Friday',
    classes: [
      { id: uid(), subject: 'Applied Physics', timeStart: '08:30', timeEnd: '10:00', room: 'N-25-B', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
      { id: uid(), subject: 'Civics & Community', timeStart: '10:00', timeEnd: '11:30', room: 'N-15', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200' },
    ]
  },
  {
    day: 'Saturday',
    classes: [
      { id: uid(), subject: 'Islamic Studies', timeStart: '08:30', timeEnd: '10:00', room: 'N-17', color: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200' },
      { id: uid(), subject: 'Applied Physics', timeStart: '10:00', timeEnd: '11:30', room: 'N-23', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
      { id: uid(), subject: 'Civics & Community', timeStart: '11:30', timeEnd: '13:00', room: 'N-13', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200' },
      { id: uid(), subject: 'Applied Physics Lab', timeStart: '13:00', timeEnd: '16:00', room: 'Phy-Lab (P-1)', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
    ]
  },
  { day: 'Sunday', classes: [] },
];

export const FINALS_SCHEDULE: Exam[] = [
  { id: uid(), course: 'Calculus I', date: '2025-12-24', time: '01:30 PM', duration: '3 hrs', room: 'TBA', color: 'bg-orange-100 border-orange-300 dark:bg-orange-900/50' },
  { id: uid(), course: 'ICT', date: '2025-12-29', time: '09:30 AM', duration: '3 hrs', room: 'TBA', color: 'bg-purple-100 border-purple-300 dark:bg-purple-900/50' },
  { id: uid(), course: 'Applied Physics', date: '2025-12-30', time: '01:30 PM', duration: '3 hrs', room: 'TBA', color: 'bg-blue-100 border-blue-300 dark:bg-blue-900/50' },
  { id: uid(), course: 'Islamic Studies', date: '2026-01-01', time: '09:30 AM', duration: '3 hrs', room: 'TBA', color: 'bg-teal-100 border-teal-300 dark:bg-teal-900/50' },
  { id: uid(), course: 'Civics & Community', date: '2026-01-02', time: '09:30 AM', duration: '3 hrs', room: 'TBA', color: 'bg-indigo-100 border-indigo-300 dark:bg-indigo-900/50' },
  { id: uid(), course: 'Functional English', date: '2026-01-05', time: '09:30 AM', duration: '3 hrs', room: 'TBA', color: 'bg-pink-100 border-pink-300 dark:bg-pink-900/50' },
  { id: uid(), course: 'Basic Mathematics', date: '2026-01-07', time: '01:30 PM', duration: '3 hrs', room: 'TBA', color: 'bg-red-100 border-red-300 dark:bg-red-900/50' },
  { id: uid(), course: 'German', date: '2026-01-08', time: '01:30 PM', duration: '3 hrs', room: 'TBA', color: 'bg-yellow-100 border-yellow-300 dark:bg-yellow-900/50' },
];

export const INITIAL_TASKS: Task[] = [
  { id: uid(), title: 'Calculus Assignment #1', type: 'Assignment', dueDate: '2025-09-20', completed: false, subject: 'Calculus' },
  { id: uid(), title: 'Physics Lab Report', type: 'Lab Report', dueDate: '2025-09-22', completed: false, subject: 'Physics' },
  { id: uid(), title: 'Prepare for German Quiz', type: 'Quiz', dueDate: '2025-09-25', completed: true, subject: 'German' },
];

export const ANNOUNCEMENTS: Announcement[] = [
  { id: uid(), title: 'Welcome FA25-ELC-C 💛', content: 'Welcome to your new class hub! Check here for daily updates.', date: 'Posted 2 hrs ago', isPinned: true, author: 'CR', isNew: true },
  { id: uid(), title: 'Finals Date Sheet', content: 'The final exam date sheet has been released. Please check the Finals tab.', date: 'Posted Today', author: 'Admin' },
  { id: uid(), title: 'Calculus Class Rescheduled', content: 'Sir announced that tomorrows Calculus class is moved to 11:30.', date: 'Posted Yesterday', author: 'Teacher' },
];

export const MOTIVATIONS = [
  "You're doing great 💛",
  "Drink water! 💧",
  "One step at a time.",
  "Belive in your glow ✨",
  "You got this, FA25!",
  "Make today amazing 🌟",
  "Breathe. You're okay.",
  "Focus on the progress 🚀"
];

export const DEFAULT_CONFIG: AppConfig = {
  heroTitle: 'Welcome, FA25-ELC-C 💛',
  heroSubtitle: 'Good Morning ☀️',
  welcomeMessage: 'Welcome to your Class Hub — FA25-ELC-C, Your Second Family 💛',
  motivations: MOTIVATIONS
};

// --- CHAT HELPERS ---

export const ADJECTIVES = ['Happy', 'Sleepy', 'Cool', 'Smart', 'Lucky', 'Fast', 'Chill', 'Wild', 'Neon', 'Cosmic', 'Sunny', 'Brave', 'Kind'];
export const ANIMALS = ['Panda', 'Tiger', 'Cat', 'Dog', 'Fox', 'Owl', 'Koala', 'Lion', 'Bear', 'Rabbit', 'Duck', 'Hawk', 'Wolf'];
export const AVATAR_COLORS = [
  'bg-red-400', 'bg-orange-400', 'bg-amber-400', 'bg-yellow-400', 'bg-lime-400', 
  'bg-green-400', 'bg-emerald-400', 'bg-teal-400', 'bg-cyan-400', 'bg-sky-400', 
  'bg-blue-400', 'bg-indigo-400', 'bg-violet-400', 'bg-purple-400', 'bg-fuchsia-400', 'bg-pink-400', 'bg-rose-400'
];

export const getRandomName = () => {
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  return `${adj} ${animal}`;
};

export const getRandomColor = () => {
  return AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
};
