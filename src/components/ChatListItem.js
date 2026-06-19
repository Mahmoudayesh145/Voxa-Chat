import React, { memo, useEffect, useState } from 'react';
import { User } from 'lucide-react';
import useAuthStore from '../stores/useAuthStore';

function ChatListItem({ item, isChat, isSelected, onSelect }) {
  const [userInfo, setUserInfo] = useState(null);
  const getUserInfoById = useAuthStore((state) => state.IdInfo);

  useEffect(() => {
    let isActive = true;

    if (isChat && item?._id) {
      const loadUserInfo = async () => {
        const fetchedUser = await getUserInfoById(item._id);
        if (isActive) {
          setUserInfo(fetchedUser);
        }
      };

      if (!userInfo || userInfo._id !== item._id) {
        loadUserInfo();
      }
    } else {
      setUserInfo(null);
    }

    return () => {
      isActive = false;
    };
  }, [isChat, item?._id]);

  // If it's a contact, we already have the full item. 
  // If it's a chat, we use the fetched userInfo or a fallback.
  const userObj = isChat 
    ? (userInfo || { _id: item._id, username: "Loading..." }) 
    : item;

  return (
    <button
      onClick={() => onSelect(userObj)}
      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
        isSelected
          ? 'bg-cyan-500/10 border border-cyan-500/20'
          : 'hover:bg-white/5 border border-transparent'
      }`}
    >
      <div className="h-12 w-12 rounded-full bg-slate-800 overflow-hidden shrink-0 border border-white/10 flex items-center justify-center">
        {userObj.avatar ? (
          <img src={userObj.avatar} alt="avatar" className="h-full w-full object-cover" />
        ) : (
          <User className="h-6 w-6 text-slate-400" />
        )}
      </div>
      
      <div className="flex-1 text-left overflow-hidden">
        <div className="font-medium text-slate-200 truncate">
          {userObj.username || 'Unknown User'}
        </div>
        {isChat && item.lastMessage && (
          <div className="text-xs text-slate-400 truncate mt-0.5">
            {item.lastMessage.content || 'Attachment...'}
          </div>
        )}
        {!isChat && (
          <div className="text-xs text-slate-500 truncate mt-0.5">
            {userObj.email}
          </div>
        )}
      </div>
    </button>
  );
}

export default memo(ChatListItem);