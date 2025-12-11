import React, { useState, useEffect } from 'react';
import { Home, Calendar, BookOpen, Bell, ListTodo, Moon, Sun, Heart, Smile, Sparkles, Clock, MapPin, Lock, ChevronRight, MessageCircle } from 'lucide-react';
import { ViewState, DayOfWeek, Task, ClassSession, DailySchedule, Exam, Announcement, AppConfig, ChatUser, ChatMessage } from './types';
import { WEEKLY_TIMETABLE, FINALS_SCHEDULE, INITIAL_TASKS, ANNOUNCEMENTS, MOTIVATIONS, DEFAULT_CONFIG } from './constants';
import ClassCard from './components/ClassCard';
import Confetti from './components/Confetti';
import AdminPortal from './components/AdminPortal';
import ChatView from './components/ChatView';

// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  // --- STATE WITH PERSISTENCE ---
  const [activeView, setActiveView] = useState<ViewState>('home');
  const [darkMode, setDarkMode] = useState(false);
  
  // Data States
  const [timetable, setTimetable] = useState<DailySchedule[]>(() => {
    const saved = localStorage.getItem('timetable');
    return saved ? JSON.parse(saved) : WEEKLY_TIMETABLE;
  });
  const [exams, setExams] = useState<Exam[]>(() => {
    const saved = localStorage.getItem('exams');
    return saved ? JSON.parse(saved) : FINALS_SCHEDULE;
  });
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('announcements');
    return saved ? JSON.parse(saved) : ANNOUNCEMENTS;
  });
  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('appConfig');
    return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
  });
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('chatMessages');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentUser, setCurrentUser] = useState<ChatUser | null>(() => {
    const saved = localStorage.getItem('chatUser');
    return saved ? JSON.parse(saved) : null;
  });

  // Admin Auth State
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');
  const [loginAttempts, setLoginAttempts] = useState(0);

  // Persistence Effects
  useEffect(() => localStorage.setItem('timetable', JSON.stringify(timetable)), [timetable]);
  useEffect(() => localStorage.setItem('exams', JSON.stringify(exams)), [exams]);
  useEffect(() => localStorage.setItem('tasks', JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem('announcements', JSON.stringify(announcements)), [announcements]);
  useEffect(() => localStorage.setItem('appConfig', JSON.stringify(config)), [config]);
  useEffect(() => localStorage.setItem('chatMessages', JSON.stringify(chatMessages)), [chatMessages]);
  useEffect(() => {
      if(currentUser) localStorage.setItem('chatUser', JSON.stringify(currentUser));
  }, [currentUser]);

  // Dark Mode Effect
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);


  // --- ADMIN HANDLERS ---
  const handleAdminLogin = (e: React.FormEvent) => {
      e.preventDefault();
      if (loginAttempts > 5) {
          setAdminError("Too many attempts. Locked out.");
          return;
      }
      // Updated Auth
      if (adminEmail === 'iammuneebrafi@gmail.com' && adminPass === '12345678') {
          setActiveView('admin-dashboard');
          setAdminError('');
          setLoginAttempts(0);
      } else {
          setAdminError("Invalid credentials.");
          setLoginAttempts(prev => prev + 1);
      }
  };

  // --- SUB-COMPONENTS (Defined inside to access state) ---

  const HomeView: React.FC = () => {
    const [greeting, setGreeting] = useState('');
    const [randomQuote, setRandomQuote] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good Morning ☀️');
        else if (hour < 18) setGreeting('Good Afternoon 🌤️');
        else setGreeting('Good Evening 🌙');

        setRandomQuote(config.motivations[Math.floor(Math.random() * config.motivations.length)]);
    }, []);

    // Logic to find next class
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayName = days[new Date().getDay()];
    const todaySchedule = timetable.find(d => d.day === todayName);
    const todayClasses = todaySchedule ? todaySchedule.classes : [];

    return (
        <div className="space-y-6 pb-24 animate-fade-in">
        {/* Hero */}
        <div className="bg-brand-yellow/20 dark:bg-yellow-900/20 p-6 rounded-3xl relative overflow-hidden">
            <div className="relative z-10">
                <h1 className="text-2xl font-bold text-yellow-800 dark:text-yellow-100 mb-1">{config.heroTitle}</h1>
                <p className="text-yellow-700 dark:text-yellow-200 opacity-90 font-medium">{greeting}</p>
                <p className="text-sm mt-3 text-yellow-800/70 dark:text-yellow-200/60 italic">"{randomQuote}"</p>
            </div>
            <div className="absolute -right-4 -top-4 text-yellow-300 opacity-20">
                <Sparkles size={120} />
            </div>
        </div>

        {/* Mood Banner */}
        <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <span className="text-sm font-medium">Class Vibe Today:</span>
            <div className="flex gap-2">
                <span className="animate-bounce-slight text-2xl" style={{animationDelay: '0s'}}>😴</span>
                <span className="animate-bounce-slight text-2xl" style={{animationDelay: '0.2s'}}>☕</span>
                <span className="animate-bounce-slight text-2xl" style={{animationDelay: '0.4s'}}>📚</span>
            </div>
        </div>

        {/* Today's Schedule Preview */}
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Today's Classes</h2>
                <button onClick={() => setActiveView('timetable')} className="text-sm text-brand-blue font-bold dark:text-blue-300">See All</button>
            </div>
            
            {todayClasses.length > 0 ? (
                <div className="space-y-3">
                    {/* Next Class Countdown (Mock) */}
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white p-4 rounded-2xl shadow-md flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold opacity-80 uppercase tracking-wider">Next Class In</p>
                            <p className="text-2xl font-extrabold">01h 20m</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-semibold">{todayClasses[0].subject}</p>
                            <p className="text-xs opacity-90">{todayClasses[0].room}</p>
                        </div>
                    </div>

                    {todayClasses.map(cls => <ClassCard key={cls.id} session={cls} isToday />)}
                </div>
            ) : (
                <div className="text-center py-10 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-dashed border-gray-300 dark:border-gray-600">
                    <Smile className="mx-auto h-12 w-12 text-gray-400 mb-2" />
                    <p className="text-gray-500 dark:text-gray-400">No classes today! Go enjoy life 😄</p>
                </div>
            )}
        </div>

        {/* Quick Links Grid */}
        <div className="grid grid-cols-2 gap-4">
            <button onClick={() => setActiveView('finals')} className="p-4 bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200 rounded-2xl flex flex-col items-center justify-center gap-2 transition-transform active:scale-95">
                <BookOpen size={24} />
                <span className="font-bold">Finals Date Sheet</span>
            </button>
            <button onClick={() => setActiveView('tasks')} className="p-4 bg-violet-100 dark:bg-violet-900/40 text-violet-800 dark:text-violet-200 rounded-2xl flex flex-col items-center justify-center gap-2 transition-transform active:scale-95">
                <ListTodo size={24} />
                <span className="font-bold">My Tasks</span>
            </button>
        </div>
        </div>
    );
  };

  const TimetableView: React.FC = () => {
    // Dynamic days from data, ensuring order is correct
    const dayOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const availableDays = timetable.map(t => t.day);
    const sortedDays = dayOrder.filter(d => availableDays.includes(d as DayOfWeek));
    
    const [activeDay, setActiveDay] = useState<string>('');

    useEffect(() => {
        const d = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        if (sortedDays.includes(d)) setActiveDay(d);
        else setActiveDay(sortedDays[0] || 'Monday');
    }, []);

    const activeSchedule = timetable.find(d => d.day === activeDay);

    return (
        <div className="pb-24 animate-slide-up">
            <h2 className="text-2xl font-bold mb-4 sticky top-0 bg-gray-50 dark:bg-gray-900 py-4 z-10 flex justify-between items-center">
                Weekly Schedule 📅
                <span className="text-xs bg-brand-yellow text-yellow-900 px-2 py-1 rounded-full font-bold">Week 4</span>
            </h2>

            {/* Day Tabs */}
            <div className="flex overflow-x-auto no-scrollbar gap-2 mb-6 pb-2">
                {sortedDays.map(day => (
                    <button 
                        key={day}
                        onClick={() => setActiveDay(day)}
                        className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all ${
                            activeDay === day 
                            ? 'bg-gray-800 text-white dark:bg-white dark:text-gray-900 shadow-lg transform scale-105' 
                            : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
                        }`}
                    >
                        {day.slice(0, 3)}
                    </button>
                ))}
            </div>

            {/* Schedule */}
            <div className="space-y-4 min-h-[50vh]">
                {activeSchedule && activeSchedule.classes.length > 0 ? (
                    activeSchedule.classes.map((cls, idx) => (
                        <div key={cls.id} style={{ animationDelay: `${idx * 0.1}s` }} className="animate-slide-up">
                            <ClassCard session={cls} />
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                        <Sparkles size={48} className="mb-4 text-brand-yellow" />
                        <p>No classes on {activeDay}.</p>
                        <p className="text-sm">Enjoy your day off! 💛</p>
                    </div>
                )}
            </div>
        </div>
    );
  };

  const FinalsView: React.FC = () => {
    return (
        <div className="pb-24 animate-slide-up">
            <div className="bg-gradient-to-r from-pink-400 to-rose-400 rounded-3xl p-6 text-white mb-6 shadow-lg shadow-pink-200 dark:shadow-none">
                <h2 className="text-xl font-bold mb-1">Final Exams 🎓</h2>
                <p className="opacity-90 text-sm">FA25 ELC Section C</p>
                <div className="mt-4 bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                    <p className="text-xs font-bold uppercase tracking-wider mb-1">Exam Venue Note</p>
                    <p className="text-sm">Please arrive 15 mins before start time. Bring your ID card!</p>
                </div>
            </div>

            <div className="space-y-4">
                {exams.map((exam, idx) => (
                    <div key={exam.id} style={{ animationDelay: `${idx * 0.1}s` }} className={`animate-slide-up p-4 rounded-2xl border-l-4 shadow-sm bg-white dark:bg-gray-800 ${exam.color}`}>
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className="font-bold text-lg">{exam.course}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{exam.date}</p>
                            </div>
                            <span className="text-xs font-bold bg-white dark:bg-black/20 px-2 py-1 rounded text-gray-600 dark:text-gray-300">
                                {exam.duration}
                            </span>
                        </div>
                        <div className="flex gap-4 text-sm font-medium opacity-80">
                            <div className="flex items-center gap-1">
                                <Clock size={14} /> {exam.time}
                            </div>
                            <div className="flex items-center gap-1">
                                <MapPin size={14} /> {exam.room}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
  };

  const TasksView: React.FC = () => {
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [showConfetti, setShowConfetti] = useState(false);

    const toggleTask = (id: string) => {
        setTasks(prev => prev.map(t => {
            if (t.id === id) {
                const isCompleting = !t.completed;
                if (isCompleting) {
                    setShowConfetti(true);
                    setTimeout(() => setShowConfetti(false), 2000);
                }
                return { ...t, completed: isCompleting };
            }
            return t;
        }));
    };

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        const newTask: Task = {
            id: Date.now().toString(),
            title: newTaskTitle,
            type: 'Assignment',
            dueDate: new Date().toISOString().split('T')[0],
            completed: false,
            subject: 'General'
        };
        setTasks([newTask, ...tasks]);
        setNewTaskTitle('');
    };

    return (
        <div className="pb-24 animate-slide-up relative">
            {showConfetti && <Confetti active={true} />}
            
            <h2 className="text-2xl font-bold mb-6 sticky top-0 bg-gray-50 dark:bg-gray-900 py-4 z-10">My Tasks ✅</h2>

            {/* Add Task Input */}
            <form onSubmit={addTask} className="mb-8 flex gap-2">
                <input 
                    type="text" 
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Add a new task..." 
                    className="flex-1 bg-white dark:bg-gray-800 border-none rounded-2xl px-5 py-3 shadow-sm focus:ring-2 focus:ring-brand-yellow outline-none"
                />
                <button type="submit" className="bg-brand-yellow text-yellow-900 rounded-2xl w-12 flex items-center justify-center font-bold text-xl shadow-sm active:scale-95 transition-transform">
                    +
                </button>
            </form>

            <div className="space-y-6">
                <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">To Do</h3>
                    <div className="space-y-3">
                        {tasks.filter(t => !t.completed).length === 0 && (
                            <p className="text-gray-400 italic text-sm">Nothing to do! You're free! 🦋</p>
                        )}
                        {tasks.filter(t => !t.completed).map(task => (
                            <div key={task.id} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm flex items-center gap-3">
                                <button 
                                    onClick={() => toggleTask(task.id)}
                                    className="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center hover:border-brand-yellow transition-colors"
                                >
                                </button>
                                <div className="flex-1">
                                    <p className="font-bold text-gray-800 dark:text-gray-200">{task.title}</p>
                                    <div className="flex gap-2 text-xs mt-1">
                                        <span className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded text-gray-500">{task.subject}</span>
                                        <span className="text-rose-500 font-medium">Due: {task.dueDate}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Completed</h3>
                    <div className="space-y-3 opacity-60">
                        {tasks.filter(t => t.completed).map(task => (
                            <div key={task.id} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl flex items-center gap-3">
                                <button 
                                    onClick={() => toggleTask(task.id)}
                                    className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center text-white text-xs"
                                >
                                    ✓
                                </button>
                                <p className="font-medium line-through text-gray-500">{task.title}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
  };

  const AnnouncementsView: React.FC = () => {
    return (
        <div className="pb-24 animate-slide-up">
             <h2 className="text-2xl font-bold mb-6 sticky top-0 bg-gray-50 dark:bg-gray-900 py-4 z-10">Notice Board 📣</h2>
             
             <div className="space-y-4">
                {announcements.map(ann => (
                    <div key={ann.id} className={`p-5 rounded-2xl shadow-sm border ${ann.isPinned ? 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-900/50' : 'bg-white border-gray-100 dark:bg-gray-800 dark:border-gray-700'}`}>
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                {ann.isPinned && <span className="text-lg">📌</span>}
                                <span className="text-xs font-bold text-gray-400 uppercase">{ann.author}</span>
                            </div>
                            {ann.isNew && (
                                <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-bold animate-pulse">NEW ✨</span>
                            )}
                        </div>
                        <h3 className="font-bold text-lg mb-2">{ann.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-3">{ann.content}</p>
                        <p className="text-xs text-gray-400 text-right">{ann.date}</p>
                    </div>
                ))}
             </div>
        </div>
    );
  };

  // --- RENDER LOGIC ---

  if (activeView === 'admin-login') {
      return (
          <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg w-full max-w-sm animate-pop">
                  <div className="text-center mb-6">
                      <Lock className="mx-auto h-12 w-12 text-brand-yellow mb-2" />
                      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Admin Portal</h2>
                      <p className="text-sm text-gray-500">Restricted Access</p>
                  </div>
                  <form onSubmit={handleAdminLogin} className="space-y-4">
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
                          <input 
                            type="email" 
                            value={adminEmail}
                            onChange={(e) => setAdminEmail(e.target.value)}
                            className="w-full p-3 bg-gray-50 dark:bg-gray-700 rounded-xl border-none focus:ring-2 focus:ring-brand-yellow outline-none dark:text-white"
                          />
                      </div>
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Password</label>
                          <input 
                            type="password" 
                            value={adminPass}
                            onChange={(e) => setAdminPass(e.target.value)}
                            className="w-full p-3 bg-gray-50 dark:bg-gray-700 rounded-xl border-none focus:ring-2 focus:ring-brand-yellow outline-none dark:text-white"
                          />
                      </div>
                      {adminError && <p className="text-red-500 text-sm text-center font-bold">{adminError}</p>}
                      <button type="submit" className="w-full bg-brand-yellow text-yellow-900 font-bold py-3 rounded-xl shadow-md active:scale-95 transition-transform">
                          Access Portal
                      </button>
                  </form>
                  <button onClick={() => setActiveView('home')} className="mt-6 w-full text-sm text-gray-400 hover:text-gray-600">
                      Cancel
                  </button>
              </div>
          </div>
      );
  }

  if (activeView === 'admin-dashboard') {
      return (
          <AdminPortal 
            timetable={timetable} setTimetable={setTimetable}
            exams={exams} setExams={setExams}
            tasks={tasks} setTasks={setTasks}
            announcements={announcements} setAnnouncements={setAnnouncements}
            chatMessages={chatMessages} setChatMessages={setChatMessages}
            config={config} setConfig={setConfig}
            onLogout={() => setActiveView('home')}
            onBack={() => setActiveView('home')}
          />
      );
  }

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      
      {/* Top Header */}
      <header className="fixed top-0 w-full z-40 bg-gray-50/90 dark:bg-gray-900/90 backdrop-blur-md px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-brand-yellow flex items-center justify-center text-yellow-900 font-bold text-xs shadow-sm">
                C
            </div>
            <span className="font-bold text-lg tracking-tight">FA25-ELC-C</span>
        </div>
        <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-300 transition-transform active:scale-90"
        >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      {/* Main Content Area */}
      <main className="pt-20 px-6 max-w-md mx-auto min-h-screen">
        {activeView === 'home' && <HomeView />}
        {activeView === 'timetable' && <TimetableView />}
        {activeView === 'finals' && <FinalsView />}
        {activeView === 'tasks' && <TasksView />}
        {activeView === 'announcements' && <AnnouncementsView />}
        {activeView === 'chat' && <ChatView messages={chatMessages} setMessages={setChatMessages} currentUser={currentUser} setCurrentUser={setCurrentUser} />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 pb-safe pt-2 px-6 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
            <NavButton 
                active={activeView === 'home'} 
                onClick={() => setActiveView('home')} 
                icon={<Home size={24} />} 
                label="Home" 
            />
            <NavButton 
                active={activeView === 'timetable'} 
                onClick={() => setActiveView('timetable')} 
                icon={<Calendar size={24} />} 
                label="Time" 
            />
            
            {/* FAB for tasks (Centered) */}
            <div className="relative -top-6">
                <button 
                    onClick={() => setActiveView('tasks')}
                    className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transform transition-transform ${activeView === 'tasks' ? 'bg-gray-800 text-white dark:bg-white dark:text-black scale-110' : 'bg-brand-yellow text-yellow-900 hover:scale-105'}`}
                >
                    <ListTodo size={24} />
                </button>
            </div>

            <NavButton 
                active={activeView === 'chat'} 
                onClick={() => setActiveView('chat')} 
                icon={<MessageCircle size={24} />} 
                label="Chat" 
            />
            <NavButton 
                active={activeView === 'announcements'} 
                onClick={() => setActiveView('announcements')} 
                icon={<Bell size={24} />} 
                label="News" 
            />
        </div>
        <div className="h-4 w-full"></div> {/* Safe area spacer */}
        
        {/* Hidden Admin Trigger (Footer Link) */}
        <div className="absolute bottom-1 right-2 opacity-50 text-[10px] text-gray-300">
             <button onClick={() => setActiveView('admin-login')}>Admin</button>
        </div>
      </nav>
    </div>
  );
};

// Helper for Nav Buttons
const NavButton: React.FC<{active: boolean, onClick: () => void, icon: React.ReactNode, label: string}> = ({ active, onClick, icon, label }) => (
    <button 
        onClick={onClick}
        className={`flex flex-col items-center gap-1 p-2 transition-all ${active ? 'text-brand-blue dark:text-brand-green transform scale-105' : 'text-gray-400 dark:text-gray-500'}`}
    >
        {icon}
        <span className="text-[10px] font-bold">{label}</span>
    </button>
);

export default App;
