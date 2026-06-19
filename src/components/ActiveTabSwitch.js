import React from 'react';
import useChatStore from '../stores/useChatStore';
import { MessageSquare, Users } from 'lucide-react';

export default function ActiveTabSwitch() {
  const { activeTab, setActiveTab } = useChatStore();

  return (
    <div className="flex p-2 bg-slate-900/50 backdrop-blur shrink-0 border-b border-white/5">
      <button
        onClick={() => setActiveTab('chats')}
        className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-all ${
          activeTab === 'chats'
            ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
            : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
        }`}
      >
        <MessageSquare className="h-4 w-4" />
        Chats
      </button>
      <button
        onClick={() => setActiveTab('contacts')}
        className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-all ${
          activeTab === 'contacts'
            ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
            : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
        }`}
      >
        <Users className="h-4 w-4" />
        Contacts
      </button>
    </div>
  );
}