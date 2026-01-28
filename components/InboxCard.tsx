
import React from 'react';
import { Sparkles, Clock } from 'lucide-react';
import { ActionItem, Priority, TaskStatus } from '../types';

interface InboxCardProps {
  item: ActionItem;
  isActive: boolean;
  onClick: () => void;
  isDesaturated: boolean;
}

const InboxCard: React.FC<InboxCardProps> = ({ item, isActive, onClick, isDesaturated }) => {
  const getPriorityStyles = (p: Priority) => {
    switch (p) {
      case Priority.P1: return 'bg-red-50 text-red-600 border-red-100';
      case Priority.P2: return 'bg-yellow-50 text-yellow-600 border-yellow-100';
      case Priority.P3: return 'bg-green-50 text-green-600 border-green-100';
    }
  };

  const cardBorder = item.priority === Priority.P1 
      ? (isActive ? 'border-red-500 ring-1 ring-red-500' : 'border-red-200') 
      : (isActive ? 'border-gray-900' : 'border-gray-100');

  return (
    <div 
      onClick={onClick}
      className={`
        relative p-4 rounded-xl border-2 transition-all duration-300 bg-white shadow-sm hover:shadow-md cursor-pointer
        ${cardBorder}
        ${isDesaturated ? 'opacity-40 grayscale-[0.5]' : ''}
        ${item.status === TaskStatus.ACTIONED ? 'bg-gray-50 border-dashed opacity-60' : ''}
      `}
    >
      <div className="flex justify-between items-start mb-2">
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getPriorityStyles(item.priority)}`}>
          {item.priority === Priority.P1 ? '[P1] CRITICAL BLOCKER' : item.priority}
        </span>
        <div className="flex items-center text-gray-400 text-[10px]">
          <Clock className="w-3 h-3 mr-1" />
          {item.receivedAt}
        </div>
      </div>
      
      <h3 className={`text-sm font-semibold mb-1 leading-snug text-gray-900`}>
        {item.title}
      </h3>
      <p className="text-xs text-gray-400 truncate mb-3">
        {item.subtitle}
      </p>

      {item.priority === Priority.P1 && item.status === TaskStatus.PENDING && (
        <div className="flex items-center gap-1.5 text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full w-fit">
          <Sparkles className="w-3 h-3" />
          Suggested Resolution Available
        </div>
      )}

      {item.status === TaskStatus.ACTIONED && (
        <div className="flex items-center gap-1.5 text-[10px] font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full w-fit">
          Actioned
        </div>
      )}
    </div>
  );
};

export default InboxCard;
