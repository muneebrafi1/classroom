export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface ClassSession {
  id: string;
  subject: string;
  timeStart: string; // "08:30"
  timeEnd: string;   // "10:00"
  room: string;
  teacher?: string;
  color: string; // Tailwind color class snippet, e.g., "bg-yellow-100 text-yellow-800"
}

export interface DailySchedule {
  day: DayOfWeek;
  classes: ClassSession[];
}

export interface Exam {
  id: string;
  course: string;
  date: string; // ISO format YYYY-MM-DD
  time: string;
  duration: string;
  room: string;
  color: string;
}

export type TaskType = 'Assignment' | 'Quiz' | 'Lab Report' | 'Project' | 'Other';

export interface Task {
  id: string;
  title: string;
  type: TaskType;
  dueDate: string; // ISO format
  completed: boolean;
  subject: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  isPinned?: boolean;
  isNew?: boolean;
  author: string;
}

export interface AppConfig {
  heroTitle: string;
  heroSubtitle: string;
  welcomeMessage: string;
  motivations: string[];
}

export interface ChatUser {
  id: string;
  name: string;
  avatarColor: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  avatarColor: string;
  timestamp: string;
  reactions: Record<string, number>; // e.g. { '❤️': 2 }
  replyTo?: { id: string; text: string; sender: string };
  isSystem?: boolean;
}

export type ViewState = 'home' | 'timetable' | 'finals' | 'tasks' | 'announcements' | 'wall' | 'chat' | 'admin-login' | 'admin-dashboard';
