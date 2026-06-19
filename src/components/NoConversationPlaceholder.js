import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function NoConversationPlaceholder() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-950/50 backdrop-blur">
      <div className="h-24 w-24 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(34,211,238,0.1)]">
        <MessageSquare className="h-12 w-12 text-cyan-400" />
      </div>
      <h2 className="text-2xl font-semibold text-slate-100 mb-2">Welcome to Voxa Chat!</h2>
      <p className="text-slate-400 text-center max-w-md">
        Select a conversation from the sidebar to start chatting, or find someone in your contacts to begin a new conversation.
      </p>
    </div>
  );
}