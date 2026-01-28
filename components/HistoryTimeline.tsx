
import React from 'react';
import { 
  CheckCircle2, 
  Mail, 
  Zap, 
  Send, 
  MessageSquare, 
  Clock, 
  ArrowLeft,
  CheckSquare,
  StickyNote,
  Paperclip,
  Calendar,
  Sparkles
} from 'lucide-react';
import { ActionItem } from '../types';

interface HistoryTimelineProps {
  item: ActionItem;
  onBack: () => void;
}

const HistoryTimeline: React.FC<HistoryTimelineProps> = ({ item, onBack }) => {
  const events = [
    { 
      time: '9:18 AM (Mon)', 
      label: 'Acknowledgement received', 
      desc: '"Got it, thanks. Heading to Security Desk now."', 
      icon: MessageSquare,
      color: 'text-blue-500 bg-blue-50'
    },
    { 
      time: '9:17 AM (Mon)', 
      label: 'SMS Sent to Crew Lead', 
      desc: 'Message sent via Resolution Engine with Site Audit PDF attached.', 
      icon: Send,
      color: 'text-green-500 bg-green-50'
    },
    { 
      time: '9:16 AM (Mon)', 
      label: 'Resolution Engine triggered', 
      desc: 'AI context search and draft generation completed in 4.2s.', 
      icon: Zap,
      color: 'text-purple-500 bg-purple-50'
    },
    { 
      time: '4:55 PM (Fri)', 
      label: 'Original Email received', 
      desc: `Subject: "${item.client} Site Access Update"`, 
      icon: Mail,
      color: 'text-gray-500 bg-gray-50'
    },
  ];

  const navItems = [
    { label: 'Timeline', icon: Clock },
    { label: 'Tasks', icon: CheckSquare },
    { label: 'Notes', icon: StickyNote },
    { label: 'Files', icon: Paperclip },
    { label: 'Emails', icon: Mail },
    { label: 'Calendar', icon: Calendar },
  ];

  return (
    <div className="h-full flex flex-col bg-white overflow-hidden animate-in fade-in duration-500">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 bg-white z-20 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </button>
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-1 rounded">
                <Building2Logo className="w-4 h-4 fill-white" />
              </div>
              <h1 className="font-semibold text-gray-900">{item.client} #{item.id} - Resolution</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> AI ASSISTED
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="flex items-center px-6 border-b border-gray-100 bg-white shrink-0 h-12">
        <div className="flex gap-4">
          {navItems.map((nav) => (
            <button
              key={nav.label}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold transition-all rounded-md ${
                nav.label === 'Timeline' 
                  ? 'text-[#333333]' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <nav.icon className="w-3.5 h-3.5" />
              {nav.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar bg-gray-50/20">
        <div className="max-w-3xl mx-auto py-12 px-6">
          <div className="mb-12 flex items-center justify-between bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{item.client} #{item.id}</h2>
              <p className="text-gray-500 text-sm mt-1">Audit Trail & Completed Actions</p>
            </div>
            <div className="flex items-center gap-3 bg-green-50 px-6 py-3 rounded-2xl border border-green-100 shadow-sm animate-in zoom-in duration-700">
              <div className="bg-green-500 rounded-full p-1.5">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="block text-sm font-bold text-green-700">Crisis Resolved</span>
                <span className="block text-[10px] font-medium text-green-600 uppercase tracking-wide">Time-to-Resolution: 45s</span>
              </div>
            </div>
          </div>

          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-gray-100">
            {events.map((event, idx) => (
              <div key={idx} className="relative flex items-start gap-6 group animate-in slide-in-from-left duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className={`mt-1 flex-shrink-0 w-10 h-10 rounded-full border-4 border-white shadow-sm flex items-center justify-center z-10 ${event.color}`}>
                  <event.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 pb-2">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{event.label}</h4>
                    <time className="text-xs font-medium text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {event.time}
                    </time>
                  </div>
                  <div className="text-sm text-gray-500 italic bg-gray-50/50 p-4 rounded-xl border border-gray-100 leading-relaxed">
                    {event.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Building2Logo = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/>
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/>
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>
    <path d="M10 6h4"/>
    <path d="M10 10h4"/>
    <path d="M10 14h4"/>
    <path d="M10 18h4"/>
  </svg>
);

export default HistoryTimeline;
