import React, { memo, useEffect, useState } from 'react';
import { User } from 'lucide-react';
import useAuthStore from '../stores/useAuthStore';

const getAttachmentLabel = (attachment) => {
  if (!attachment) return 'Attachment...';

  if (typeof attachment === 'string') {
    try {
      const [rawUrl, queryString = ''] = attachment.split('?');
      const name = new URLSearchParams(queryString).get('name');
      return name || decodeURIComponent(rawUrl.split('/').pop() || 'Attachment...');
    } catch (error) {
      return decodeURIComponent(attachment.split('/').pop() || 'Attachment...');
    }
  }

  if (typeof attachment === 'object') {
    return attachment.name || attachment.originalname || decodeURIComponent((attachment.url || attachment.secure_url || '').split('?')[0].split('/').pop() || 'Attachment...');
  }

  return 'Attachment...';
};

function ChatListItem({ item, isChat, isSelected, onSelect }) {
  const [userInfo, setUserInfo] = useState(null);
  const getUserInfoById = useAuthStore((state) => state.IdInfo);
  const onlineUsers = useAuthStore((state) => state.onlineUsers);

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
      <div className="relative h-12 w-12 rounded-full bg-slate-800 overflow-hidden shrink-0 border border-white/10 flex items-center justify-center">
        {userObj.avatar ? (
          <img src={userObj.avatar} alt="avatar" className="h-full w-full object-cover" />
        ) : (
          <User className="h-6 w-6 text-slate-400" />
        )}
        {onlineUsers.includes(userObj._id) && (
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-slate-900 rounded-full z-10" />
        )}
      </div>
      
      <div className="flex-1 text-left overflow-hidden">
        <div className="font-medium text-slate-200 truncate">
          {userObj.username || 'Unknown User'}
        </div>
        {isChat && item.lastMessage && (
          <div className="text-xs text-slate-400 truncate mt-0.5">
            {item.lastMessage.content || getAttachmentLabel(item.lastMessage.attachment?.[0])}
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