import React, { useEffect } from 'react';
import useChatStore from '../stores/useChatStore';
import ChatListItem from './ChatListItem';


export default function ChatLists() {
  const { 
    activeTab, 
    allContacts, 
    allChats, 
    getAllContacts, 
    getMyChatPartners, 
    isUserLoading,
    selectedUser,
    setSelectedUser
  } = useChatStore();

  useEffect(() => {
    if (activeTab === 'contacts') {
      getAllContacts();
    } else {
      getMyChatPartners();
    }
  }, [activeTab, getAllContacts, getMyChatPartners]);

  const dataList = activeTab === 'contacts' ? allContacts : allChats;

  if (isUserLoading) {
    return (
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-3 animate-pulse">
            <div className="h-12 w-12 rounded-full bg-white/5"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-white/5 rounded w-1/2"></div>
              <div className="h-3 bg-white/5 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!dataList || dataList.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 text-center text-slate-500 text-sm">
        No {activeTab === 'contacts' ? 'contacts' : 'chats'} found.
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
      {dataList.map((item) => {
        const isChat = activeTab === 'chats';
        const isSelected = selectedUser?._id === item._id;

        return (
          <ChatListItem 
            key={item._id} 
            item={item} 
            isChat={isChat} 
            isSelected={isSelected}
            onSelect={setSelectedUser}
          />
        );
      })}
    </div>
  );
}