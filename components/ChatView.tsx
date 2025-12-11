import React, { useState, useEffect, useRef } from 'react';
import { Send, Smile, MoreVertical, RefreshCw, X, Reply, User, Image as ImageIcon } from 'lucide-react';
import { ChatMessage, ChatUser } from '../types';
import { getRandomName, getRandomColor, uid } from '../constants';

interface ChatViewProps {
  messages: ChatMessage[];
  setMessages: (msgs: ChatMessage[]) => void;
  currentUser: ChatUser | null;
  setCurrentUser: (user: ChatUser | null) => void;
}

const REACTIONS = ['❤️', '😂', '😭', '🔥', '👍'];

const ChatView: React.FC<ChatViewProps> = ({ messages, setMessages, currentUser, setCurrentUser }) => {
  const [inputText, setInputText] = useState('');
  const [showIdentityModal, setShowIdentityModal] = useState(false);
  const [tempName, setTempName] = useState('');
  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!currentUser) {
      setShowIdentityModal(true);
      setTempName(getRandomName());
    }
    scrollToBottom();
  }, [currentUser]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleJoin = () => {
    if (!tempName.trim()) return;
    const user: ChatUser = {
      id: uid(),
      name: tempName,
      avatarColor: getRandomColor()
    };
    setCurrentUser(user);
    setShowIdentityModal(false);
    
    // System welcome message
    const sysMsg: ChatMessage = {
        id: uid(),
        text: `${user.name} joined the lounge! 🎉`,
        senderId: 'system',
        senderName: 'System',
        avatarColor: 'bg-gray-400',
        timestamp: new Date().toISOString(),
        reactions: {},
        isSystem: true
    };
    setMessages([...messages, sysMsg]);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || !currentUser) return;

    const newMessage: ChatMessage = {
      id: uid(),
      text: inputText,
      senderId: currentUser.id,
      senderName: currentUser.name,
      avatarColor: currentUser.avatarColor,
      timestamp: new Date().toISOString(),
      reactions: {},
      replyTo: replyingTo ? { id: replyingTo.id, text: replyingTo.text, sender: replyingTo.senderName } : undefined
    };

    setMessages([...messages, newMessage]);
    setInputText('');
    setReplyingTo(null);
  };

  const handleReaction = (msgId: string, emoji: string) => {
    setMessages(messages.map(m => {
      if (m.id === msgId) {
        const currentCount = m.reactions[emoji] || 0;
        return { ...m, reactions: { ...m.reactions, [emoji]: currentCount + 1 } };
      }
      return m;
    }));
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in relative">
      {/* Identity Modal */}
      {showIdentityModal && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-2xl w-full max-w-sm text-center animate-pop">
            <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">Choose Identity 🎭</h2>
            <p className="text-gray-500 mb-6 text-sm">Pick a fun name to chat anonymously!</p>
            
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-2xl mb-4 flex items-center justify-between">
               <input 
                 value={tempName}
                 onChange={(e) => setTempName(e.target.value)}
                 className="bg-transparent border-none outline-none font-bold text-lg text-center w-full dark:text-white"
                 placeholder="Your Name"
               />
               <button onClick={() => setTempName(getRandomName())} className="p-2 text-gray-500 hover:text-brand-yellow">
                 <RefreshCw size={20} />
               </button>
            </div>

            <button 
              onClick={handleJoin}
              className="w-full bg-brand-yellow text-yellow-900 font-bold py-3 rounded-xl shadow-md hover:scale-105 transition-transform"
            >
              Join Chat 🚀
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 mb-4 sticky top-0 z-10">
        <div>
           <h2 className="font-bold text-lg text-gray-800 dark:text-white">Anonymous Lounge 💬✨</h2>
           <p className="text-xs text-green-500 font-bold flex items-center gap-1">
             <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> 
             {Math.floor(Math.random() * 5) + 3} Online
           </p>
        </div>
        {currentUser && (
            <div onClick={() => setShowIdentityModal(true)} className={`w-8 h-8 rounded-full ${currentUser.avatarColor} flex items-center justify-center text-white text-xs font-bold cursor-pointer shadow-sm`}>
                {currentUser.name.charAt(0)}
            </div>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-4 px-2 pb-4">
        {messages.length === 0 && (
            <div className="text-center py-20 opacity-50">
                <p className="text-4xl mb-2">👻</p>
                <p>It's quiet here...</p>
                <p className="text-sm">Be the first to say hi!</p>
            </div>
        )}
        
        {messages.map((msg, idx) => {
          const isMe = msg.senderId === currentUser?.id;
          
          if (msg.isSystem) {
              return (
                  <div key={msg.id} className="text-center text-xs text-gray-400 my-2">
                      <span className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">{msg.text}</span>
                  </div>
              )
          }

          return (
            <div key={msg.id} className={`flex gap-2 ${isMe ? 'flex-row-reverse' : 'flex-row'} animate-slide-up`}>
              {/* Avatar */}
              {!isMe && (
                <div className={`w-8 h-8 rounded-full flex-shrink-0 ${msg.avatarColor} flex items-center justify-center text-white text-[10px] font-bold shadow-sm self-end mb-1`}>
                  {msg.senderName.charAt(0)}
                </div>
              )}
              
              <div className={`flex flex-col max-w-[75%] ${isMe ? 'items-end' : 'items-start'}`}>
                <span className="text-[10px] text-gray-400 ml-1 mb-1">{msg.senderName}</span>
                
                {/* Bubble */}
                <div 
                   onDoubleClick={() => setReplyingTo(msg)}
                   className={`relative px-4 py-2 rounded-2xl shadow-sm text-sm break-words cursor-pointer transition-all active:scale-95 ${
                    isMe 
                    ? 'bg-brand-yellow text-yellow-900 rounded-tr-none' 
                    : 'bg-white dark:bg-gray-800 dark:text-gray-100 rounded-tl-none border border-gray-100 dark:border-gray-700'
                   }`}
                >
                  {/* Reply Context */}
                  {msg.replyTo && (
                      <div className={`text-xs border-l-2 pl-2 mb-1 opacity-70 ${isMe ? 'border-yellow-700' : 'border-gray-300'}`}>
                          <span className="font-bold">{msg.replyTo.sender}</span>: {msg.replyTo.text.substring(0, 20)}...
                      </div>
                  )}
                  {msg.text}
                </div>

                {/* Footer: Time + Reactions */}
                <div className="flex items-center gap-2 mt-1 px-1">
                   <span className="text-[10px] text-gray-400">{formatTime(msg.timestamp)}</span>
                   
                   {/* Reactions Display */}
                   <div className="flex gap-1">
                      {Object.entries(msg.reactions).map(([emoji, count]) => (
                          count > 0 && (
                            <button key={emoji} onClick={() => handleReaction(msg.id, emoji)} className="text-[10px] bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded-full hover:bg-gray-200">
                                {emoji} {count}
                            </button>
                          )
                      ))}
                   </div>
                   
                   {/* Add Reaction Button */}
                   <div className="group relative">
                      <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <Smile size={12} />
                      </button>
                      <div className="absolute bottom-full left-0 mb-2 bg-white dark:bg-gray-800 shadow-lg rounded-full p-1 hidden group-hover:flex gap-1 z-20">
                          {REACTIONS.map(emoji => (
                              <button key={emoji} onClick={() => handleReaction(msg.id, emoji)} className="hover:scale-125 transition-transform text-lg p-1">
                                  {emoji}
                              </button>
                          ))}
                      </div>
                   </div>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="mt-2 bg-white dark:bg-gray-800 p-3 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
        {replyingTo && (
            <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-700 p-2 rounded-lg mb-2 text-xs">
                <div className="flex items-center gap-2">
                    <Reply size={14} className="text-brand-yellow" />
                    <span className="text-gray-500 dark:text-gray-300">Replying to <span className="font-bold">{replyingTo.senderName}</span></span>
                </div>
                <button onClick={() => setReplyingTo(null)} className="text-gray-400 hover:text-red-500"><X size={14} /></button>
            </div>
        )}
        <form onSubmit={handleSendMessage} className="flex gap-2 items-center">
            <button type="button" className="p-2 text-gray-400 hover:text-brand-yellow transition-colors">
                <ImageIcon size={20} />
            </button>
            <input 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-gray-100 dark:bg-gray-900 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-yellow dark:text-white"
              placeholder="Say something nice..."
            />
            <button type="submit" disabled={!inputText.trim()} className="p-2 bg-brand-yellow text-yellow-900 rounded-full shadow-md disabled:opacity-50 disabled:shadow-none transition-transform active:scale-90">
                <Send size={18} />
            </button>
        </form>
      </div>
    </div>
  );
};

export default ChatView;
