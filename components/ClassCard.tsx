import React from 'react';
import { ClassSession } from '../types';
import { Clock, MapPin, User } from 'lucide-react';

interface Props {
  session: ClassSession;
  isToday?: boolean;
}

const ClassCard: React.FC<Props> = ({ session, isToday }) => {
  return (
    <div className={`relative p-4 rounded-2xl mb-3 transition-all duration-300 ${session.color} ${isToday ? 'shadow-lg ring-2 ring-white/50' : 'shadow-sm'}`}>
        <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg leading-tight">{session.subject}</h3>
            {isToday && <span className="text-xs bg-white/30 px-2 py-1 rounded-full font-semibold">Today</span>}
        </div>
        
        <div className="flex flex-col gap-1.5 text-sm opacity-90">
            <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{session.timeStart} - {session.timeEnd}</span>
            </div>
            <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>{session.room}</span>
            </div>
            {session.teacher && (
                <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{session.teacher}</span>
                </div>
            )}
        </div>
    </div>
  );
};

export default ClassCard;
