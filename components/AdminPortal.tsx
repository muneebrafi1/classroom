import React, { useState } from 'react';
import { DailySchedule, Exam, Task, Announcement, AppConfig, ClassSession, DayOfWeek, ChatMessage } from '../types';
import { ArrowLeft, Plus, Trash2, Edit2, Save, X, LogOut, Check, Settings, Layout, Calendar, BookOpen, Bell, ListTodo, MessageCircle } from 'lucide-react';
import { uid } from '../constants';

interface AdminPortalProps {
  timetable: DailySchedule[];
  setTimetable: (data: DailySchedule[]) => void;
  exams: Exam[];
  setExams: (data: Exam[]) => void;
  tasks: Task[];
  setTasks: (data: Task[]) => void;
  announcements: Announcement[];
  setAnnouncements: (data: Announcement[]) => void;
  chatMessages: ChatMessage[];
  setChatMessages: (msgs: ChatMessage[]) => void;
  config: AppConfig;
  setConfig: (data: AppConfig) => void;
  onLogout: () => void;
  onBack: () => void;
}

const AdminPortal: React.FC<AdminPortalProps> = ({
  timetable, setTimetable, exams, setExams, tasks, setTasks, announcements, setAnnouncements, chatMessages, setChatMessages, config, setConfig, onLogout, onBack
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'announcements' | 'tasks' | 'timetable' | 'exams' | 'chat' | 'settings'>('dashboard');

  const stats = {
    announcements: announcements.length,
    tasks: tasks.length,
    exams: exams.length,
    classes: timetable.reduce((acc, day) => acc + day.classes.length, 0),
    messages: chatMessages.length
  };

  const handleUpdateConfig = (key: keyof AppConfig, value: any) => {
    setConfig({ ...config, [key]: value });
  };

  // --- ANNOUNCEMENT HANDLERS ---
  const addAnnouncement = () => {
    const newAnn: Announcement = {
      id: uid(),
      title: 'New Announcement',
      content: 'Enter content here...',
      date: 'Just now',
      author: 'Admin',
      isNew: true
    };
    setAnnouncements([newAnn, ...announcements]);
  };
  const deleteAnnouncement = (id: string) => setAnnouncements(announcements.filter(a => a.id !== id));
  const updateAnnouncement = (id: string, field: keyof Announcement, value: any) => {
    setAnnouncements(announcements.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  // --- TASK HANDLERS ---
  const addTask = () => {
    const newTask: Task = {
      id: uid(),
      title: 'New Task',
      type: 'Assignment',
      dueDate: new Date().toISOString().split('T')[0],
      completed: false,
      subject: 'General'
    };
    setTasks([newTask, ...tasks]);
  };
  const deleteTask = (id: string) => setTasks(tasks.filter(t => t.id !== id));
  const updateTask = (id: string, field: keyof Task, value: any) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, [field]: value } : t));
  };

  // --- EXAM HANDLERS ---
  const addExam = () => {
    const newExam: Exam = {
      id: uid(),
      course: 'New Exam',
      date: new Date().toISOString().split('T')[0],
      time: '09:00 AM',
      duration: '3 hrs',
      room: 'TBA',
      color: 'bg-gray-100 border-gray-300'
    };
    setExams([...exams, newExam]);
  };
  const deleteExam = (id: string) => setExams(exams.filter(e => e.id !== id));
  const updateExam = (id: string, field: keyof Exam, value: any) => {
    setExams(exams.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  // --- TIMETABLE HANDLERS ---
  const addClass = (day: DayOfWeek) => {
    const newClass: ClassSession = {
      id: uid(),
      subject: 'New Class',
      timeStart: '00:00',
      timeEnd: '00:00',
      room: 'Room',
      color: 'bg-gray-100 text-gray-800'
    };
    setTimetable(timetable.map(d => d.day === day ? { ...d, classes: [...d.classes, newClass] } : d));
  };
  const deleteClass = (day: DayOfWeek, id: string) => {
    setTimetable(timetable.map(d => d.day === day ? { ...d, classes: d.classes.filter(c => c.id !== id) } : d));
  };
  const updateClass = (day: DayOfWeek, id: string, field: keyof ClassSession, value: any) => {
    setTimetable(timetable.map(d => d.day === day ? {
      ...d,
      classes: d.classes.map(c => c.id === id ? { ...c, [field]: value } : c)
    } : d));
  };

  // --- CHAT HANDLERS ---
  const deleteMessage = (id: string) => {
      setChatMessages(chatMessages.filter(m => m.id !== id));
  };
  const clearChat = () => {
      if(confirm("Are you sure you want to delete all messages?")) {
          setChatMessages([]);
      }
  }


  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 pb-20">
      {/* Sidebar / Topbar for Mobile */}
      <div className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <Settings className="text-brand-yellow h-6 w-6" />
              <span className="font-bold text-xl text-gray-800 dark:text-white">Admin Portal 👑</span>
            </div>
            <div className="flex items-center gap-4">
               <button onClick={onBack} className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white flex items-center gap-1">
                <ArrowLeft size={16} /> Exit
              </button>
              <button onClick={onLogout} className="text-sm font-medium text-red-500 hover:text-red-700 flex items-center gap-1">
                <LogOut size={16} /> Logout
              </button>
            </div>
          </div>
        </div>
        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto no-scrollbar border-t border-gray-200 dark:border-gray-700">
           {[
             { id: 'dashboard', label: 'Dashboard', icon: Layout },
             { id: 'announcements', label: 'News', icon: Bell },
             { id: 'tasks', label: 'Tasks', icon: ListTodo },
             { id: 'timetable', label: 'Time', icon: Calendar },
             { id: 'exams', label: 'Exams', icon: BookOpen },
             { id: 'chat', label: 'Moderation', icon: MessageCircle },
             { id: 'settings', label: 'Content', icon: Edit2 },
           ].map((tab) => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id as any)}
               className={`flex items-center gap-2 px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                 activeTab === tab.id
                   ? 'border-b-2 border-brand-yellow text-brand-yellow bg-yellow-50 dark:bg-yellow-900/10'
                   : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
               }`}
             >
               <tab.icon size={16} />
               {tab.label}
             </button>
           ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="animate-fade-in">
             <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6">
                <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">Hello, Admin! 👋</h2>
                <p className="text-gray-500 dark:text-gray-400">Everything looks good today. Website status: <span className="text-green-500 font-bold">Online</span></p>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(stats).map(([key, val]) => (
                  <div key={key} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                    <p className="text-sm text-gray-500 uppercase font-bold">{key}</p>
                    <p className="text-3xl font-bold text-brand-yellow">{val}</p>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* ANNOUNCEMENTS EDITOR */}
        {activeTab === 'announcements' && (
          <div className="animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold dark:text-white">Manage Announcements</h2>
              <button onClick={addAnnouncement} className="bg-brand-yellow text-yellow-900 px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-sm">
                <Plus size={18} /> Add New
              </button>
            </div>
            <div className="grid gap-4">
              {announcements.map(ann => (
                <div key={ann.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 space-y-2">
                      <input 
                        value={ann.title} 
                        onChange={(e) => updateAnnouncement(ann.id, 'title', e.target.value)}
                        className="w-full text-lg font-bold bg-transparent border-b border-transparent focus:border-brand-yellow outline-none dark:text-white"
                      />
                      <textarea 
                        value={ann.content} 
                        onChange={(e) => updateAnnouncement(ann.id, 'content', e.target.value)}
                        className="w-full text-sm text-gray-600 dark:text-gray-300 bg-transparent border border-gray-200 dark:border-gray-700 rounded p-2 focus:border-brand-yellow outline-none"
                        rows={2}
                      />
                    </div>
                    <button onClick={() => deleteAnnouncement(ann.id)} className="text-red-500 p-2 hover:bg-red-50 rounded-full ml-2">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                     <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={ann.isPinned} onChange={(e) => updateAnnouncement(ann.id, 'isPinned', e.target.checked)} />
                        <span className="dark:text-gray-400">Pinned</span>
                     </label>
                     <label className="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" checked={ann.isNew} onChange={(e) => updateAnnouncement(ann.id, 'isNew', e.target.checked)} />
                        <span className="dark:text-gray-400">New Tag</span>
                     </label>
                     <input 
                        value={ann.date}
                        onChange={(e) => updateAnnouncement(ann.id, 'date', e.target.value)}
                        className="bg-transparent border-b border-gray-200 dark:border-gray-700 text-gray-400 w-24"
                     />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TASKS EDITOR */}
        {activeTab === 'tasks' && (
          <div className="animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold dark:text-white">Manage Tasks</h2>
              <button onClick={addTask} className="bg-brand-yellow text-yellow-900 px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-sm">
                <Plus size={18} /> Add Task
              </button>
            </div>
            <div className="space-y-3">
              {tasks.map(task => (
                <div key={task.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm flex items-center gap-4">
                   <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input 
                        value={task.title}
                        onChange={(e) => updateTask(task.id, 'title', e.target.value)}
                        className="font-bold bg-transparent border-b border-gray-200 focus:border-brand-yellow outline-none dark:text-white"
                        placeholder="Task Title"
                      />
                      <div className="flex gap-2">
                        <input 
                          type="date"
                          value={task.dueDate}
                          onChange={(e) => updateTask(task.id, 'dueDate', e.target.value)}
                          className="bg-gray-50 dark:bg-gray-700 rounded px-2 text-sm dark:text-white"
                        />
                        <select 
                          value={task.type}
                          onChange={(e) => updateTask(task.id, 'type', e.target.value)}
                          className="bg-gray-50 dark:bg-gray-700 rounded px-2 text-sm dark:text-white"
                        >
                          <option>Assignment</option>
                          <option>Quiz</option>
                          <option>Lab Report</option>
                          <option>Project</option>
                        </select>
                      </div>
                   </div>
                   <button onClick={() => deleteTask(task.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-full">
                     <Trash2 size={18} />
                   </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TIMETABLE EDITOR */}
        {activeTab === 'timetable' && (
          <div className="animate-slide-up">
             <div className="space-y-8">
               {timetable.map(daySchedule => (
                 <div key={daySchedule.day} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-100 dark:border-gray-700 pb-2">
                      <h3 className="font-bold text-lg text-brand-yellow">{daySchedule.day}</h3>
                      <button onClick={() => addClass(daySchedule.day)} className="text-xs bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full font-bold hover:bg-gray-200 dark:hover:bg-gray-600 dark:text-white">
                        + Add Class
                      </button>
                    </div>
                    {daySchedule.classes.length === 0 ? (
                      <p className="text-sm text-gray-400 italic">No classes scheduled.</p>
                    ) : (
                      <div className="grid gap-3">
                        {daySchedule.classes.map(cls => (
                          <div key={cls.id} className="grid grid-cols-1 md:grid-cols-4 gap-2 bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg border border-gray-100 dark:border-gray-700 items-center relative group">
                             <input 
                               value={cls.subject}
                               onChange={(e) => updateClass(daySchedule.day, cls.id, 'subject', e.target.value)}
                               className="font-bold bg-transparent border-b border-transparent focus:border-brand-yellow outline-none text-sm dark:text-white"
                               placeholder="Subject"
                             />
                             <div className="flex gap-2">
                               <input 
                                 type="time"
                                 value={cls.timeStart}
                                 onChange={(e) => updateClass(daySchedule.day, cls.id, 'timeStart', e.target.value)}
                                 className="bg-white dark:bg-gray-800 text-xs p-1 rounded border dark:border-gray-600 dark:text-white"
                               />
                               <span className="text-gray-400">-</span>
                               <input 
                                 type="time"
                                 value={cls.timeEnd}
                                 onChange={(e) => updateClass(daySchedule.day, cls.id, 'timeEnd', e.target.value)}
                                 className="bg-white dark:bg-gray-800 text-xs p-1 rounded border dark:border-gray-600 dark:text-white"
                               />
                             </div>
                             <input 
                               value={cls.room}
                               onChange={(e) => updateClass(daySchedule.day, cls.id, 'room', e.target.value)}
                               className="text-xs bg-transparent border-b border-transparent focus:border-brand-yellow outline-none dark:text-gray-300"
                               placeholder="Room"
                             />
                             <input 
                               value={cls.color}
                               onChange={(e) => updateClass(daySchedule.day, cls.id, 'color', e.target.value)}
                               className="text-[10px] text-gray-400 bg-transparent outline-none truncate"
                               placeholder="Color Class"
                             />
                             <button 
                                onClick={() => deleteClass(daySchedule.day, cls.id)}
                                className="absolute -right-2 -top-2 bg-red-500 text-white rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                             >
                               <X size={12} />
                             </button>
                          </div>
                        ))}
                      </div>
                    )}
                 </div>
               ))}
             </div>
          </div>
        )}

        {/* EXAMS EDITOR */}
        {activeTab === 'exams' && (
          <div className="animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold dark:text-white">Manage Final Exams</h2>
              <button onClick={addExam} className="bg-brand-yellow text-yellow-900 px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-sm">
                <Plus size={18} /> Add Exam
              </button>
            </div>
            <div className="grid gap-4">
              {exams.map(exam => (
                <div key={exam.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-l-4 border-gray-100 dark:border-gray-700" style={{ borderLeftColor: '#FFD56B' }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div>
                          <label className="text-xs text-gray-400 uppercase font-bold">Course</label>
                          <input 
                            value={exam.course}
                            onChange={(e) => updateExam(exam.id, 'course', e.target.value)}
                            className="w-full font-bold bg-transparent border-b border-gray-200 focus:border-brand-yellow outline-none dark:text-white"
                          />
                       </div>
                       <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs text-gray-400 uppercase font-bold">Date</label>
                            <input 
                                type="date"
                                value={exam.date}
                                onChange={(e) => updateExam(exam.id, 'date', e.target.value)}
                                className="w-full bg-gray-50 dark:bg-gray-700 text-sm p-1 rounded dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-gray-400 uppercase font-bold">Time</label>
                            <input 
                                value={exam.time}
                                onChange={(e) => updateExam(exam.id, 'time', e.target.value)}
                                className="w-full bg-gray-50 dark:bg-gray-700 text-sm p-1 rounded dark:text-white"
                            />
                          </div>
                       </div>
                    </div>
                    <div className="mt-4 flex justify-between items-center">
                        <div className="flex gap-2">
                            <input 
                              value={exam.room}
                              onChange={(e) => updateExam(exam.id, 'room', e.target.value)}
                              className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded dark:text-gray-300"
                              placeholder="Venue"
                            />
                             <input 
                              value={exam.duration}
                              onChange={(e) => updateExam(exam.id, 'duration', e.target.value)}
                              className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded dark:text-gray-300"
                              placeholder="Duration"
                            />
                        </div>
                        <button onClick={() => deleteExam(exam.id)} className="text-red-500 hover:text-red-700 text-sm font-bold flex items-center gap-1">
                           <Trash2 size={14} /> Remove
                        </button>
                    </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CHAT MODERATION */}
        {activeTab === 'chat' && (
           <div className="animate-slide-up">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold dark:text-white">Chat Moderation</h2>
                <button onClick={clearChat} className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-sm hover:bg-red-600">
                  <Trash2 size={18} /> Clear All History
                </button>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                 <div className="max-h-[500px] overflow-y-auto p-4 space-y-2">
                    {chatMessages.length === 0 && <p className="text-center text-gray-400">Chat is clean.</p>}
                    {chatMessages.map(msg => (
                       <div key={msg.id} className="flex justify-between items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg group">
                          <div>
                             <p className="text-xs font-bold text-gray-500">{msg.senderName} <span className="font-normal opacity-50">({msg.timestamp})</span></p>
                             <p className="text-sm dark:text-gray-200">{msg.text}</p>
                          </div>
                          <button onClick={() => deleteMessage(msg.id)} className="text-red-400 hover:text-red-600 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                             <X size={16} />
                          </button>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        )}

        {/* CONTENT SETTINGS */}
        {activeTab === 'settings' && (
           <div className="animate-slide-up space-y-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                 <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">Homepage Content</h3>
                 <div className="space-y-4">
                    <div>
                       <label className="block text-sm font-bold text-gray-500 mb-1">Hero Title</label>
                       <input 
                         value={config.heroTitle}
                         onChange={(e) => handleUpdateConfig('heroTitle', e.target.value)}
                         className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                       />
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-500 mb-1">Welcome Message</label>
                       <textarea 
                         value={config.welcomeMessage}
                         onChange={(e) => handleUpdateConfig('welcomeMessage', e.target.value)}
                         className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                         rows={3}
                       />
                    </div>
                 </div>
              </div>

               <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                 <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">Motivational Messages</h3>
                 <div className="space-y-2">
                    {config.motivations.map((msg, idx) => (
                       <div key={idx} className="flex gap-2">
                          <input 
                            value={msg}
                            onChange={(e) => {
                               const newMotivations = [...config.motivations];
                               newMotivations[idx] = e.target.value;
                               handleUpdateConfig('motivations', newMotivations);
                            }}
                            className="flex-1 p-2 border rounded-lg text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                          />
                          <button 
                            onClick={() => {
                               const newMotivations = config.motivations.filter((_, i) => i !== idx);
                               handleUpdateConfig('motivations', newMotivations);
                            }}
                            className="text-red-500 p-2"
                          >
                            <Trash2 size={16} />
                          </button>
                       </div>
                    ))}
                    <button 
                      onClick={() => handleUpdateConfig('motivations', [...config.motivations, 'New Message 💛'])}
                      className="text-sm font-bold text-brand-yellow mt-2"
                    >
                      + Add Message
                    </button>
                 </div>
              </div>
           </div>
        )}

      </div>
    </div>
  );
};

export default AdminPortal;
