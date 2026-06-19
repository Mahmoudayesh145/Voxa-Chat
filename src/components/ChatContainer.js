import React, { useEffect, useState, useRef } from 'react';
import useChatStore from '../stores/useChatStore';
import useAuthStore from '../stores/useAuthStore';
import { Send, Image as ImageIcon, User, Paperclip } from 'lucide-react';

export default function ChatContainer() {
  const { 
    selectedUser, 
    messages, 
    getMessages, 
    sendMessage, 
    isMessagesLoading,
    isSendingMessage 
  } = useChatStore();
  const { User: currentUser } = useAuthStore();
  const [text, setText] = useState('');
  const [attachment, setAttachment] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (selectedUser?._id) {
      getMessages(selectedUser._id);
    }
  }, [selectedUser?._id]);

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

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAttachment(e.target.files[0]);
    }
  };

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
        <div className="h-10 w-10 rounded-full bg-slate-800 overflow-hidden flex items-center justify-center shrink-0">
          {selectedUser?.avatar ? (
            <img src={selectedUser.avatar} alt={selectedUser.username} className="h-full w-full object-cover" />
          ) : (
            <User className="h-5 w-5 text-slate-400" />
          )}
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-slate-100">{selectedUser?.username || 'Unknown User'}</span>
          <span className="text-xs text-slate-400">{selectedUser?.email}</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar flex flex-col">
        {messages.map((msg, index) => {
          const isOwn = msg.sender?._id === currentUser?._id || msg.sender === currentUser?._id;
          return (
            <div key={msg._id || index} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] rounded-2xl p-3 ${
                isOwn ? 'bg-cyan-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-100 rounded-bl-none border border-white/10'
              }`}>
                {msg.attachment && msg.attachment.length > 0 && (
                  <div className="mb-2 flex flex-col gap-2">
                    {msg.attachment.map((att, i) => {
                      const isImg = att.match(/\.(jpeg|jpg|gif|png|webp|svg)$/i) != null;
                      const filename = att.split('/').pop().split('?')[0]; // basic filename extraction
                      
                      if (isImg) {
                        return <img key={i} src={att} alt="Attachment" className="rounded-xl max-h-48 object-cover" />;
                      } else {
                        let downloadUrl = att;
                        if (att.includes('/upload/')) {
                          downloadUrl = att.replace('/upload/', '/upload/fl_attachment/');
                        }
                        
                        return (
                          <a 
                            key={i} 
                            href={downloadUrl} 
                            download 
                            target="_blank" 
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
            onChange={(e) => setText(e.target.value)}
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