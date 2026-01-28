
import React from 'react';
import { 
  Inbox, 
  Search, 
  Settings, 
  HelpCircle,
  ChevronDown,
  Users,
  Target,
  CheckSquare,
  StickyNote,
  GitBranch,
  Building2
} from 'lucide-react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  hasP1: boolean;
}

interface NavItem {
  id: AppView | string;
  label: string;
  icon: React.ElementType;
  badge?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, hasP1 }) => {
  const navItems: NavItem[] = [
    { id: AppView.INBOX, label: 'Inbox', icon: Inbox, badge: hasP1 },
    { id: 'people', label: 'People', icon: Users },
    { id: 'opportunities', label: 'Opportunities', icon: Target },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'notes', label: 'Notes', icon: StickyNote },
    { id: 'workflows', label: 'Workflows', icon: GitBranch },
    { id: 'companies', label: 'Companies', icon: Building2 },
  ];

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0 overflow-y-auto custom-scrollbar">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-gray-900">
          <div className="w-6 h-6 bg-gray-900 rounded-md flex items-center justify-center text-white text-[10px]">T</div>
          <span>Twenty</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      <div className="px-3 mt-2">
        <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-md cursor-pointer group">
          <Search className="w-4 h-4" />
          <span>Search</span>
          <span className="ml-auto text-[10px] bg-gray-200 px-1.5 rounded text-gray-400 group-hover:bg-gray-300">/</span >
        </div>
        <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-md cursor-pointer">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </div>
      </div>

      <div className="mt-8 px-3">
        <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Workspace</p>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                const isAppView = Object.values(AppView).includes(item.id as AppView);
                if (isAppView) {
                  setView(item.id as AppView);
                }
              }}
              className={`w-full flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentView === item.id 
                  ? 'text-[#333333]' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <item.icon className={`w-4 h-4 ${currentView === item.id ? 'text-[#333333]' : 'text-gray-500'}`} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto flex h-2 w-2 rounded-full bg-red-500 pulse-red" />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 cursor-pointer">
          <HelpCircle className="w-4 h-4" />
          <span>Support</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
