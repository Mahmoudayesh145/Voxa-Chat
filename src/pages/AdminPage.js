import React, { useEffect, useState } from 'react';
import useAdminStore from '../stores/useAdminStore';
import useAuthStore from '../stores/useAuthStore';
import { Lock, Unlock, Trash2, LogOut, Users } from 'lucide-react';
import PageLoader from '../components/PageLoader';

export default function AdminPage() {
    const { 
        isAdmin, 
        isCheckingAuth, 
        checkAdminAuth, 
        login, 
        logout, 
        users, 
        isLoadingUsers, 
        fetchUsers, 
        toggleBlockStatus, 
        deleteUser,
        globalError,
        globalSuccess,
        clearError,
        clearSuccess
    } = useAdminStore();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        checkAdminAuth();
    }, [checkAdminAuth]);

    useEffect(() => {
        if (isAdmin) {
            fetchUsers();
        }
    }, [isAdmin, fetchUsers]);

    useEffect(() => {
        if (globalError) {
            useAuthStore.getState().setGlobalError(globalError);
            clearError();
        }
        if (globalSuccess) {
            useAuthStore.getState().setGlobalSuccess(globalSuccess);
            clearSuccess();
        }
    }, [globalError, globalSuccess, clearError, clearSuccess]);

    if (isCheckingAuth) return <PageLoader />;

    if (!isAdmin) {
        return (
            <div className="flex flex-col items-center justify-center h-full w-full max-w-md mx-auto p-6 z-10">
                <div className="bg-slate-800/80 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl w-full">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 text-red-400 mb-4">
                            <Lock className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">Admin Access</h2>
                        <p className="text-slate-400 mt-2">Enter credentials to manage users</p>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); login(email, password); }} className="space-y-4">
                        <input
                            type="email"
                            placeholder="Admin Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                            required
                        />
                        <input
                            type="password"
                            placeholder="Admin Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                            required
                        />
                        <button type="submit" className="w-full py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-medium transition-colors shadow-lg shadow-red-500/20">
                            Login as Admin
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full w-full max-w-6xl mx-auto p-6 flex flex-col z-10">
            <div className="flex items-center justify-between mb-8 bg-slate-800/50 p-6 rounded-2xl border border-white/10">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-500/20 rounded-xl text-red-400">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">User Management</h1>
                        <p className="text-slate-400">Total Users: {users.length}</p>
                    </div>
                </div>
                <button onClick={logout} className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </div>

            <div className="flex-1 bg-slate-800/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-900/50 border-b border-white/10">
                                <th className="p-4 font-semibold text-slate-300">User</th>
                                <th className="p-4 font-semibold text-slate-300">Email</th>
                                <th className="p-4 font-semibold text-slate-300">Status</th>
                                <th className="p-4 font-semibold text-slate-300 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoadingUsers ? (
                                <tr>
                                    <td colSpan="4" className="p-8 text-center text-slate-400">Loading users...</td>
                                </tr>
                            ) : users.map(user => (
                                <tr key={user._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-full object-cover bg-slate-700" />
                                            <span className="font-medium text-white">{user.username}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-slate-400">{user.email}</td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${user.isBlocked ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                            {user.isBlocked ? 'Blocked' : 'Active'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button 
                                                onClick={() => toggleBlockStatus(user._id)}
                                                className={`p-2 rounded-lg transition-colors ${user.isBlocked ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20' : 'bg-orange-500/10 text-orange-400 hover:bg-orange-500/20'}`}
                                                title={user.isBlocked ? "Unblock User" : "Block User"}
                                            >
                                                {user.isBlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                                            </button>
                                            <button 
                                                onClick={() => { if(window.confirm('Are you sure you want to delete this user?')) deleteUser(user._id); }}
                                                className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                                                title="Delete User"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
