
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Plus, 
  ChevronUp, 
  ChevronDown, 
  MoreHorizontal, 
  CheckCircle,
  MessageCircle,
  X,
  AlertCircle,
  Clock,
  Zap
} from 'lucide-react';
import Sidebar from './components/Sidebar';
import InboxCard from './components/InboxCard';
import ResolutionWorkspace from './components/ResolutionWorkspace';
import HistoryTimeline from './components/HistoryTimeline';
import { AppView, ActionItem, Priority, TaskStatus } from './types';

const INITIAL_INBOX: ActionItem[] = [
  {
    id: '1',
    priority: Priority.P1,
    title: 'Site Access Emergency - Deadbolt Change',
    subtitle: 'Walmart Store #2419 - HVAC/Roofing Installation',
    receivedAt: 'Fri, Nov 5, 2025 4:56 PM',
    status: TaskStatus.PENDING,
    description: '',
    client: 'Walmart'
  },
  {
    id: '2',
    priority: Priority.P2,
    title: 'Payment Authorization Required',
    subtitle: 'Target Store #8832 - Electrical Upgrade',
    receivedAt: 'Fri, Nov 5, 2025 4:56 PM',
    status: TaskStatus.PENDING,
    description: '',
    client: 'Target'
  },
  {
    id: '3',
    priority: Priority.P3,
    title: 'Quarterly Review Invitation',
    subtitle: 'Home Depot - Regional Partnership',
    receivedAt: 'Fri, Nov 5, 2025 4:56 PM',
    status: TaskStatus.PENDING,
    description: '',
    client: 'Home Depot'
  }
];

const SuccessToast: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => (
  <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] animate-in slide-in-from-top duration-300">
    <div className="bg-green-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 font-medium">
      <CheckCircle className="w-5 h-5" />
      {message}
      <button onClick={onClose} className="hover:opacity-75"><X className="w-4 h-4" /></button>
    </div>
  </div>
);

const CrewLeadReply: React.FC = () => (
  <div className="fixed bottom-6 right-6 z-[60] animate-in slide-in-from-bottom duration-500">
    <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-2xl w-80 flex gap-4">
      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold shrink-0">PJ</div>
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-bold text-gray-400">CREW LEAD</span>
          <span className="text-[10px] text-gray-400">Just now</span>
        </div>
        <p className="text-sm text-gray-800 leading-snug font-medium">
          "Got it, thanks. Heading to Security Desk now."
        </p>
      </div>
    </div>
  </div>
);

const ActionCardModal: React.FC<{ onReview: () => void; onSnooze: () => void }> = ({ onReview, onSnooze }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-300 px-4">
    <div className="bg-white rounded-3xl shadow-2xl w-full max-md max-w-md overflow-hidden border border-red-100 animate-in zoom-in-95 duration-300">
      <div className="p-1 bg-red-500 w-full" />
      <div className="p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="p-3 bg-red-50 rounded-2xl">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <div className="flex items-center text-gray-400 text-xs gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5" />
            Fri, Nov 5, 2025 4:56 PM
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">
          Site Access Emergency - Deadbolt Change
        </h2>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          Walmart Store #2419 reports a critical operational update. A resolution has been pre-drafted and supporting context fetched.
        </p>

        <div className="space-y-3">
          <button 
            onClick={onReview}
            className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold text-sm shadow-xl hover:bg-black transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 fill-white" /> Review Resolution
          </button>
          <button 
            onClick={onSnooze}
            className="w-full bg-white text-gray-500 py-4 rounded-2xl font-bold text-sm border border-gray-100 hover:bg-gray-50 transition-all"
          >
            Snooze
          </button>
        </div>
      </div>
      <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-center gap-2">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Resolution Engine v2.5</span>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.INBOX);
  const [selectedItem, setSelectedItem] = useState<ActionItem | null>(null);
  const [inboxItems, setInboxItems] = useState<ActionItem[]>(INITIAL_INBOX);
  const [showToast, setShowToast] = useState(false);
  const [showReply, setShowReply] = useState(false);
  const [showActionCard, setShowActionCard] = useState(true);

  const handleResolve = (draft: string) => {
    setInboxItems(prev => prev.map(item => 
      item.id === selectedItem?.id ? { ...item, status: TaskStatus.ACTIONED } : item
    ));
    
    setShowToast(true);
    setCurrentView(AppView.TIMELINE);
    
    setTimeout(() => {
      setShowReply(true);
    }, 1500);

    setTimeout(() => {
      setShowToast(false);
    }, 4000);
    setTimeout(() => {
      setShowReply(false);
    }, 7000);
  };

  const startP1Resolution = useCallback(() => {
    const p1 = inboxItems.find(i => i.id === '1');
    if (p1) {
      setSelectedItem(p1);
      setCurrentView(AppView.RESOLUTION);
    }
    setShowActionCard(false);
  }, [inboxItems]);

  const activeP1 = inboxItems.find(i => i.priority === Priority.P1 && i.status === TaskStatus.PENDING);

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      {showActionCard && (
        <ActionCardModal 
          onReview={startP1Resolution}
          onSnooze={() => setShowActionCard(false)}
        />
      )}

      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        hasP1={!!activeP1} 
      />

      {showToast && (
        <SuccessToast 
          message="Update relayed to Crew Lead. Deal Status updated to 'Actioned'." 
          onClose={() => setShowToast(false)} 
        />
      )}

      {showReply && <CrewLeadReply />}

      <main className="ml-64 flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-6 shrink-0 sticky top-0 z-40">
          <div className="flex items-center gap-3 text-sm font-medium text-gray-500">
            <InboxCardIcon className="w-4 h-4" />
            <span>Inbox</span>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900">Action Items</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-xs font-medium border border-gray-200 rounded hover:bg-gray-50 flex items-center gap-1.5 transition-colors">
              <Plus className="w-3.5 h-3.5" /> Create Record
            </button>
            <button className="px-3 py-1.5 text-xs font-medium bg-white border border-gray-200 rounded hover:bg-gray-50 flex items-center gap-1.5 transition-colors">
              <Plus className="w-3.5 h-3.5" /> New Record
            </button>
            <div className="flex border border-gray-200 rounded bg-white ml-2 overflow-hidden">
              <button className="p-1.5 border-r border-gray-200 hover:bg-gray-50"><ChevronUp className="w-3.5 h-3.5 text-gray-400" /></button>
              <button className="p-1.5 hover:bg-gray-50"><ChevronDown className="w-3.5 h-3.5 text-gray-400" /></button>
            </div>
            <button className="p-1.5 border border-gray-200 rounded hover:bg-gray-50 ml-1">
              <MoreHorizontal className="w-4 h-4 text-gray-400" />
            </button>
            <div className="ml-2 flex items-center gap-1 text-[10px] text-gray-400 border border-gray-200 rounded px-1.5 py-1">
              <CommandKey className="w-2.5 h-2.5" /> K
            </div>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <div className={`
            w-[400px] bg-white border-r border-gray-200 flex flex-col shrink-0
            ${currentView === AppView.RESOLUTION || currentView === AppView.TIMELINE ? 'hidden lg:flex' : 'flex'}
          `}>
            <div className="p-8 border-b border-gray-50">
              <h2 className="text-2xl font-bold text-gray-900 text-center">Action Items</h2>
              <p className="text-sm text-gray-400 text-center mt-1">Manage critical notifications and action items</p>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {inboxItems.filter(item => item.status !== TaskStatus.ACTIONED).map((item) => {
                // Restore non-clickable constraint for P2/P3 as requested
                const isP1 = item.priority === Priority.P1;
                return (
                  <InboxCard 
                    key={item.id} 
                    item={item} 
                    isActive={selectedItem?.id === item.id}
                    onClick={() => {
                      if (!isP1) return; // Non-clickable for non-P1
                      setSelectedItem(item);
                      if (item.priority === Priority.P1 || item.status === TaskStatus.ACTIONED) {
                        setCurrentView(item.status === TaskStatus.ACTIONED ? AppView.TIMELINE : AppView.RESOLUTION);
                      } else {
                        setCurrentView(AppView.TIMELINE);
                      }
                    }}
                    isDesaturated={!isP1 || (!!activeP1 && item.id !== activeP1.id)}
                  />
                );
              })}
              {inboxItems.every(item => item.status === TaskStatus.ACTIONED) && (
                <div className="py-12 text-center">
                  <CheckCircle className="w-12 h-12 text-green-100 mx-auto mb-4" />
                  <p className="text-sm font-medium text-gray-400">All clear! No pending actions.</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 flex flex-col bg-gray-50/50 min-w-0">
            {currentView === AppView.RESOLUTION && selectedItem ? (
              <ResolutionWorkspace 
                item={selectedItem} 
                onBack={() => setCurrentView(AppView.INBOX)} 
                onResolve={handleResolve}
              />
            ) : currentView === AppView.TIMELINE && selectedItem ? (
              <HistoryTimeline 
                item={selectedItem} 
                onBack={() => setCurrentView(AppView.INBOX)} 
              />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <InboxCardIcon className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Select an item to resolve</h3>
                <p className="text-sm text-gray-500 max-w-xs mt-2">
                  Pick an action item from your inbox to view detailed AI context and suggested resolutions.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const InboxCardIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </svg>
);

const CommandKey = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3Z" />
    <path d="M6 21a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3v12a3 3 0 0 0 3 3Z" />
    <path d="M21 18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12Z" />
  </svg>
);

export default App;
