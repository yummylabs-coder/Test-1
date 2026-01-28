
import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, 
  FileText, 
  Phone, 
  Mail, 
  User, 
  Zap, 
  Send,
  Sparkles,
  Clock,
  CheckSquare,
  StickyNote,
  Paperclip,
  Calendar
} from 'lucide-react';
import { ActionItem } from '../types';
import { GoogleGenAI } from "@google/genai";

interface ResolutionWorkspaceProps {
  item: ActionItem;
  onBack: () => void;
  onResolve: (draft: string) => void;
}

const ResolutionWorkspace: React.FC<ResolutionWorkspaceProps> = ({ item, onBack, onResolve }) => {
  const [draft, setDraft] = useState(
    `URGENT: ${item.client} #${item.id} changed roof access to physical deadbolt (no keypad). I've attached the Site Audit PDF with new entry point details. Please meet Facility Lead Marcus Williams at 6:45 AM at the North Loading Dock to get keys.`
  );
  const [activeTab, setActiveTab] = useState<'SMS' | 'Slack' | 'Phone'>('SMS');
  const [isGenerating, setIsGenerating] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const navItems = [
    { label: 'Timeline', icon: Clock },
    { label: 'Tasks', icon: CheckSquare },
    { label: 'Notes', icon: StickyNote },
    { label: 'Files', icon: Paperclip },
    { label: 'Emails', icon: Mail },
    { label: 'Calendar', icon: Calendar },
  ];

  const handleRegenerate = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Draft a professional, urgent resolution message for the following issue in a facility management CRM:
          Client: ${item.client}
          Context: ${item.title} - ${item.subtitle}
          Specific Problem: Access changed from digital keypad to physical deadbolt.
          Site Detail: ${item.client} Location #${item.id}
          Key Stakeholder: Marcus Williams (Facilities Lead)
          Recipient: Peter Johnson (Crew Lead)
          Preferred Channel: ${activeTab}
          
          The message should be concise, professional, include Marcus Williams' name, the exact location (North Loading Dock), and the meeting time (6:45 AM).`,
        config: {
          systemInstruction: "You are an expert Facility Management Coordinator. You write brief, high-impact messages that resolve blockers quickly and professionally.",
          temperature: 0.7,
        },
      });

      if (response.text) {
        setDraft(response.text.trim());
      }
    } catch (error) {
      console.error("Gemini AI generation error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEditClick = () => {
    textareaRef.current?.focus();
  };

  return (
    <div className="h-full flex flex-col bg-white overflow-hidden animate-in slide-in-from-right duration-300">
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
                nav.label === 'Tasks' 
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

      {/* Narrative vertical flow */}
      <div className="flex-1 overflow-y-auto custom-scrollbar bg-gray-50/20">
        <div className="max-w-4xl mx-auto pb-32">
          
          {/* 01. THE PROBLEM */}
          <section className="py-12 px-8 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-900 text-white text-[10px] font-bold">01</span>
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">The Problem</h2>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                {item.subtitle}. Site Manager reports a critical access change from digital keypad to physical deadbolt. 
                Installation crew scheduled for <span className="text-gray-900 font-semibold underline decoration-blue-500 underline-offset-4">7:00 AM Monday</span> will be unable to access the roof without a physical key.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <button className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                  <Mail className="w-4 h-4" /> View Original Thread
                </button>
                <div className="w-1 h-1 bg-gray-300 rounded-full" />
                <button className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                  <FileText className="w-4 h-4" /> View Site History
                </button>
              </div>
            </div>
          </section>

          {/* 02. SUPPORTING CONTEXT */}
          <section className="py-12 px-8 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-900 text-white text-[10px] font-bold">02</span>
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Supporting Context</h2>
            </div>
            <div className="grid grid-cols-2 gap-8">
              {/* PDF Context */}
              <div className="p-6 border border-gray-100 rounded-2xl bg-white shadow-sm hover:border-blue-200 transition-all group">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-50 rounded-xl">
                    <FileText className="w-6 h-6 text-red-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-bold text-gray-900">Site Audit - {item.client}.pdf</h4>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                        <Zap className="w-3 h-3 fill-blue-600" /> VECTOR SEARCH MATCH
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                      AI found entry point details on <span className="font-semibold text-gray-900">Page 14</span>. Current roof access is located at North Loading Dock.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Context */}
              <div className="p-6 border border-gray-100 rounded-2xl bg-white shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 border border-gray-200">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-gray-900">Marcus Williams</h4>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-tighter">Facilities Lead (Keyholder)</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="w-3.5 h-3.5" /> (555) 234-8901
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-3.5 h-3.5" /> marcus.williams@walmart.com
                  </div>
                </div>
                <div className="flex gap-2 mt-6">
                  <button className="flex-1 flex items-center justify-center gap-2 text-xs font-bold text-gray-700 bg-gray-50 border border-gray-200 px-3 py-2.5 rounded-xl hover:bg-gray-100 transition-colors">
                    Dial Marcus
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 text-xs font-bold text-gray-700 bg-gray-50 border border-gray-200 px-3 py-2.5 rounded-xl hover:bg-gray-100 transition-colors">
                    Email Thread
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 03. PROPOSED RESOLUTION */}
          <section className="py-12 px-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-900 text-white text-[10px] font-bold">03</span>
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Proposed Resolution</h2>
              </div>
              <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                {['Phone', 'SMS', 'Slack'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${activeTab === tab ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-xl relative group focus-within:border-blue-500 transition-all">
              {isGenerating && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center">
                  <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
                  <p className="text-sm font-bold text-gray-900">AI is drafting resolution...</p>
                </div>
              )}
              
              <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-blue-200">PJ</div>
                  <div>
                    <span className="block text-xs font-bold text-gray-900 leading-none">Peter Johnson</span>
                    <span className="block text-[10px] text-gray-400 font-semibold uppercase mt-0.5">Crew Lead</span>
                  </div>
                </div>
                <button 
                  onClick={handleRegenerate}
                  disabled={isGenerating}
                  className="flex items-center gap-2 text-[10px] font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors uppercase disabled:opacity-50"
                >
                  <Zap className="w-3 h-3 fill-blue-600" /> Regenerate Draft
                </button>
              </div>
              
              <textarea
                ref={textareaRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-full h-48 p-8 text-lg text-gray-700 focus:outline-none resize-none bg-white leading-relaxed placeholder-gray-300"
                placeholder="Type your resolution message here..."
              />

              <div className="px-8 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <span>Characters: {draft.length}</span>
                <button onClick={handleEditClick} className="hover:text-blue-500 transition-colors uppercase">Edit</button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Persistent Footer Action Bar */}
      <div className="px-8 py-6 bg-white border-t border-gray-100 flex items-center justify-between shadow-2xl shrink-0 z-30">
        <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
          <Zap className="w-4 h-4 text-blue-500" />
          Resolution Engine v2.5 • Context Confidence: 98%
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="px-6 py-3 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
          >
            Discard
          </button>
          <button 
            onClick={() => onResolve(draft)}
            className="px-10 py-4 bg-gray-900 text-white rounded-2xl font-bold text-sm shadow-xl hover:bg-black transition-all active:scale-[0.98] flex items-center gap-3 group"
          >
            Send & Resolve <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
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

export default ResolutionWorkspace;
