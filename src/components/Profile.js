import React, { useState, useRef } from 'react';
import useAuthStore from '../stores/useAuthStore';
import { Camera, User, Mail, Lock, Key, CheckCircle, AlertCircle, Sparkles, Shield, Upload } from 'lucide-react';

export default function Profile() {
  const { User: currentUser, updateProfile, updateAvatar, globalError, globalSuccess } = useAuthStore();
  
  const [formData, setFormData] = useState({
    username: currentUser?.username || '',
    email: currentUser?.email || '',
    oldPassword: '',
    password: ''
  });
  
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    const payload = {};
    if (formData.username !== currentUser.username) payload.username = formData.username;
    if (formData.email !== currentUser.email) payload.email = formData.email;
    if (formData.password) {
      payload.oldPassword = formData.oldPassword;
      payload.password = formData.password;
    }

    if (Object.keys(payload).length > 0) {
      const success = await updateProfile(payload);
      if (success) {
        setFormData(prev => ({ ...prev, oldPassword: '', password: '' }));
      }
    }
    
    setIsSaving(false);
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    const data = new FormData();
    data.append("avatar", file);

    await updateAvatar(data);
    setIsUploading(false);
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header with Sparkles */}
        <div className="text-center mb-12 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 blur-3xl rounded-full"></div>
          <div className="relative">
            <p className="text-slate-400 text-lg">Manage your identity and keep your account secure</p>
          </div>
        </div>

        {/* Status Messages */}
        {globalError && (
          <div className="bg-red-500/15 border border-red-500/30 text-red-300 px-6 py-4 rounded-2xl flex items-center gap-3 backdrop-blur-sm animate-pulse">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">{globalError}</p>
          </div>
        )}
        {globalSuccess && (
          <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 px-6 py-4 rounded-2xl flex items-center gap-3 backdrop-blur-sm">
            <CheckCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">{globalSuccess}</p>
          </div>
        )}

        {/* Avatar Section - Premium */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 rounded-3xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
          <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-3xl p-8 flex flex-col items-center">
            <div className="relative mb-6" onClick={() => fileInputRef.current?.click()}>
              <div className="h-40 w-40 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-4 border-slate-700 overflow-hidden shadow-2xl cursor-pointer group/avatar flex items-center justify-center hover:scale-105 transition-transform">
                {currentUser?.avatar ? (
                  <img src={currentUser.avatar} alt="Avatar" className="h-full w-full object-cover" />
                ) : (
                  <User className="h-20 w-20 text-slate-500" />
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover/avatar:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                  <Upload className="w-8 h-8 text-white" />
                  <span className="text-xs font-semibold text-white">Change Photo</span>
                </div>
              </div>
              
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleAvatarChange} 
                disabled={isUploading}
              />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-100 mb-1">{currentUser?.username}</h3>
            <p className="text-sm text-slate-400 mb-4">{currentUser?.email}</p>
            {isUploading && (
              <div className="flex items-center gap-2 text-cyan-400 text-xs">
                <div className="w-3 h-3 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin"></div>
                Uploading photo...
              </div>
            )}
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={handleUpdateProfile} className="space-y-6">
          {/* Account Details */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-cyan-500/20 rounded-lg">
                <User className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-100">Account Details</h3>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Shield className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-100">Security</h3>
            </div>
            
            <p className="text-sm text-slate-400 mb-5">Update your password to keep your account secure</p>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Current Password</label>
                <input
                  type="password"
                  name="oldPassword"
                  value={formData.oldPassword}
                  onChange={handleInputChange}
                  placeholder="Required to change password"
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">New Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Leave blank to keep current"
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isSaving}
              className="relative group px-10 py-3.5 font-bold text-white rounded-xl overflow-hidden transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transform hover:-translate-y-0.5"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 group-hover:from-cyan-400 group-hover:to-purple-500 transition-all duration-300"></div>
              <span className="relative flex items-center gap-2">
                {isSaving ? (
                  <>
                    <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Saving Magic...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Save Changes
                  </>
                )}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
