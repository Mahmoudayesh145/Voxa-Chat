import React, { useEffect } from 'react';
import useChatStore from '../stores/useChatStore';
import ProfileHeader from '../components/ProfileHeader';
import ActiveTabSwitch from '../components/ActiveTabSwitch';
import ChatLists from '../components/ChatLists';
import ChatContainer from '../components/ChatContainer';
import NoConversationPlaceholder from '../components/NoConversationPlaceholder';
import Profile from '../components/Profile';

export default function ChatPage() {
  const { selectedUser, isProfileOpen } = useChatStore();

  return (
    <div className="h-screen w-full flex overflow-hidden bg-slate-950 text-slate-100">
      {/* Sidebar */}
      <aside className="w-80 md:w-96 flex flex-col border-r border-white/10 bg-slate-900/40 z-10 shrink-0 shadow-2xl shadow-cyan-950/20">
        <ProfileHeader />
        <ActiveTabSwitch />
        <ChatLists />
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-900/20 relative">
        {isProfileOpen ? (
          <Profile />
        ) : selectedUser ? (
          <ChatContainer />
        ) : (
          <NoConversationPlaceholder />
        )}
      </main>
    </div>
  );
}