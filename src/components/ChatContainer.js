import React, { useEffect, useState, useRef } from 'react';
import useChatStore from '../stores/useChatStore';
import useAuthStore from '../stores/useAuthStore';
import { Send, User, Paperclip, X, Download, FileText, CheckCircle2 } from 'lucide-react';

export default function ChatContainer() {
  const { 
    selectedUser, 
    messages, 
    getMessages, 
    sendMessage, 
    isMessagesLoading,
    isSendingMessage,
    subscribeToMessages,
    unsubscribeFromMessages,
    setSelectedUser
  } = useChatStore();
  const { User: currentUser, socket, onlineUsers, IdInfo } = useAuthStore();
  const [text, setText] = useState('');
  const [attachment, setAttachment] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef(null);
  const messagesEndRef = useRef(null);

  const getAttachmentMeta = (attachment) => {
    if (!attachment) {
      return { url: '', name: 'Attachment', mimetype: '' };
    }

    if (typeof attachment === 'string') {
      const [rawUrl, queryString = ''] = attachment.split('?');
      const queryParams = new URLSearchParams(queryString);
      const queryName = queryParams.get('name');
      const fallbackName = decodeURIComponent(rawUrl.split('/').pop() || 'Attachment');

      return {
        url: attachment,
        name: queryName || fallbackName || 'Attachment',
        mimetype: ''
      };
    }

    if (typeof attachment === 'object') {
      const url = attachment.url || attachment.secure_url || attachment.path || '';
      const name = attachment.name || attachment.originalname || attachment.filename || decodeURIComponent((url.split('?')[0].split('/').pop() || 'Attachment'));

      return {
        url,
        name: name || 'Attachment',
        mimetype: attachment.mimetype || attachment.contentType || ''
      };
    }

    return { url: String(attachment), name: 'Attachment', mimetype: '' };
  };

  useEffect(() => {
    if (selectedUser?._id) {
      getMessages(selectedUser._id);
      subscribeToMessages();
      
      // typing indicator listener
      if (socket) {
        socket.on("typing", (userId) => {
          if (userId === selectedUser._id) setIsTyping(true);
        });
        socket.on("stopTyping", (userId) => {
          if (userId === selectedUser._id) setIsTyping(false);
        });
      }
    }
    
    return () => {
      unsubscribeFromMessages();
      if (socket) {
        socket.off("typing");
        socket.off("stopTyping");
      }
    }
  }, [selectedUser?._id, getMessages, subscribeToMessages, unsubscribeFromMessages, socket]);

  useEffect(() => {
    if (selectedUser?.username === "Loading...") {
      IdInfo(selectedUser._id).then(user => {
        if (user) setSelectedUser(user);
      });
    }
  }, [selectedUser, IdInfo, setSelectedUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !attachment) return;

    const formData = new FormData();
    if (text.trim()) formData.append('content', text.trim());
    if (attachment) formData.append('attachment', attachment);

    await sendMessage(selectedUser._id, formData);
    setText('');
    setAttachment(null);
  };

  const handleDownload = async (e, url, filename) => {
    e.preventDefault();
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Network response was not ok");
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed, opening in new tab instead", error);
      window.open(url, '_blank');
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAttachment(e.target.files[0]);
    }
  };

  const handleTextChange = (e) => {
    setText(e.target.value);
    
    if (!socket || !selectedUser) return;
    
    socket.emit("typing", selectedUser._id);
    
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stopTyping", selectedUser._id);
    }, 2000);
  };

  const isOnline = onlineUsers.includes(selectedUser?._id);

  if (isMessagesLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-950/50 backdrop-blur">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950/50 backdrop-blur overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-white/10 bg-white/5 shrink-0">
        <div className="relative h-10 w-10 rounded-full bg-slate-800 overflow-hidden flex items-center justify-center shrink-0">
          {selectedUser?.avatar ? (
            <img src={selectedUser.avatar} alt={selectedUser.username} className="h-full w-full object-cover" />
          ) : (
            <User className="h-5 w-5 text-slate-400" />
          )}
          {isOnline && (
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full z-10" />
          )}
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-slate-100">{selectedUser?.username !== "Loading..." ? selectedUser?.username : 'Unknown User'}</span>
          <span className="text-xs text-slate-400">{isOnline ? 'Online' : 'Offline'}</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar flex flex-col">
        {messages.map((msg, index) => {
          const isOwn = msg.sender?._id === currentUser?._id || msg.sender === currentUser?._id;
          const attachments = Array.isArray(msg.attachment) ? msg.attachment : [];
          return (
            <div key={msg._id || index} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] rounded-2xl p-3 ${
                isOwn ? 'bg-cyan-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-100 rounded-bl-none border border-white/10'
              }`}>
                {attachments.length > 0 && (
                  <div className="mb-2 flex flex-col gap-2">
                    {attachments.map((att, i) => {
                      const { url, name, mimetype } = getAttachmentMeta(att);
                      const cleanAttUrl = url.split('?')[0];
                      const isImg = (mimetype || '').startsWith('image/') || cleanAttUrl.match(/\.(jpeg|jpg|gif|png|webp|svg)$/i) != null || cleanAttUrl.includes('/image/upload/');
                      const filename = name || cleanAttUrl.split('/').pop() || 'Attachment';

                      if (isImg) {
                        return <img key={i} src={cleanAttUrl} alt={filename} className="rounded-xl max-h-48 object-cover" />;
                      } else {
                        return (
                          <a 
                            key={i} 
                            href={cleanAttUrl} 
                            onClick={(e) => handleDownload(e, cleanAttUrl, filename)}
                            download={filename}
                            rel="noopener noreferrer" 
                            className={`flex items-center gap-2 p-2 rounded-lg transition-colors border ${
                              isOwn ? 'bg-cyan-700/50 border-cyan-500/30 text-white hover:bg-cyan-700' 
                                    : 'bg-slate-700/50 border-white/10 text-cyan-400 hover:bg-slate-700 hover:text-cyan-300'
                            }`}
                          >
                            <Paperclip className="w-4 h-4 shrink-0" />
                            <span className="text-sm truncate max-w-[200px]" title={filename}>{filename}</span>
                          </a>
                        );
                      }
                    })}
                  </div>
                )}
                {msg.content && <p className="text-sm whitespace-pre-wrap">{msg.content}</p>}
                <div className={`text-[10px] mt-1 text-right ${isOwn ? 'text-cyan-200' : 'text-slate-400'}`}>
                  {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          );
        })}
        {messages.length === 0 && (
          <div className="flex-1 flex items-center justify-center text-slate-500 text-sm">
            Say hi to start the conversation!
          </div>
        )}
        {isTyping && (
            <div className="flex justify-start">
              <div className="max-w-[75%] rounded-2xl p-3 bg-slate-800 text-slate-100 rounded-bl-none border border-white/10">
                <div className="flex gap-1.5 px-2 py-1">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="p-4 border-t border-white/10 bg-slate-900/50 shrink-0">
        {attachment && (
          <div className="mb-2 flex items-center gap-2 p-2 bg-slate-800 rounded-lg max-w-fit">
            <span className="text-xs text-slate-300 truncate max-w-[200px]">{attachment.name}</span>
            <button onClick={() => setAttachment(null)} className="text-red-400 hover:text-red-300 ml-2">×</button>
          </div>
        )}
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <button
            type="button"
            className="p-3 text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-xl transition-colors"
            onClick={() => document.getElementById('file-upload').click()}
          >
            <Paperclip className="h-5 w-5" />
          </button>
          <input 
            type="file" 
            id="file-upload" 
            className="hidden" 
            onChange={handleFileChange}
            accept="image/*, .pdf, .doc, .docx" 
          />
          <input
            type="text"
            value={text}
            onChange={handleTextChange}
            placeholder="Type a message..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
          />
          <button
            type="submit"
            disabled={(!text.trim() && !attachment) || isSendingMessage}
            className="p-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
          >
            {isSendingMessage ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}