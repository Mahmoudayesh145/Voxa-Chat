import useAuthStore from '../stores/useAuthStore';
import useChatStore from '../stores/useChatStore';
import { LogOut, User, Volume2, VolumeOff } from 'lucide-react';

export default function ProfileHeader() {
  const { User: currentUser, logout, isLoggingOut } = useAuthStore();
  const { openProfile , isSoundEnabled , toggleSound } = useChatStore();

  if (!currentUser) return null;

  return (
    <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5 backdrop-blur-md shrink-0">
      <button 
        onClick={openProfile}
        className="flex items-center gap-3 hover:bg-white/10 p-1.5 rounded-lg transition-colors text-left"
      >
        <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-800 border border-white/20 shrink-0">
          {currentUser?.avatar ? (
            <img src={currentUser.avatar} alt="Avatar" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <User className="h-6 w-6 text-slate-400" />
            </div>
          )}
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="truncate font-semibold text-slate-100">{currentUser.username}</span>
          <span className="truncate text-xs text-slate-400">{currentUser.email}</span>
        </div>
      </button>

      <button 
        onClick={toggleSound} 
        className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-full transition-colors shrink-0"
        title="Toggle Sound"
      >
        {isSoundEnabled ? (
          <Volume2 className="h-5 w-5" />
        ) : (
          <VolumeOff className="h-5 w-5" />
        )}
      </button>
      <button 
        onClick={logout} 
        disabled={isLoggingOut}
        className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-full transition-colors shrink-0"
        title="Logout"
      >
        <LogOut className="h-5 w-5" />
      </button>
    </div>
  );
}