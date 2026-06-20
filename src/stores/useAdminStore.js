import { create } from "zustand";
import axios from "../lib/axios";

const useAdminStore = create((set, get) => ({
    isAdmin: false,
    isCheckingAuth: true,
    users: [],
    isLoadingUsers: false,
    globalError: null,
    globalSuccess: null,

    clearError: () => set({ globalError: null }),
    clearSuccess: () => set({ globalSuccess: null }),

    checkAdminAuth: async () => {
        set({ isCheckingAuth: true });
        try {
            const res = await axios.get("/admin/check-auth");
            if (res.data.status === "success") {
                set({ isAdmin: true });
            }
        } catch (error) {
            set({ isAdmin: false });
        } finally {
            set({ isCheckingAuth: false });
        }
    },

    login: async (email, password) => {
        set({ globalError: null });
        try {
            const res = await axios.post("/admin/login", { email, password });
            if (res.data.status === "success") {
                set({ isAdmin: true, globalSuccess: "Admin logged in successfully" });
                get().fetchUsers();
            }
        } catch (error) {
            set({ globalError: error.response?.data?.message || "Login failed" });
        }
    },

    logout: async () => {
        try {
            await axios.post("/admin/logout");
            set({ isAdmin: false, users: [], globalSuccess: "Admin logged out" });
        } catch (error) {
            console.error("Logout failed", error);
        }
    },

    fetchUsers: async () => {
        set({ isLoadingUsers: true, globalError: null });
        try {
            const res = await axios.get("/admin/users");
            if (res.data.status === "success") {
                set({ users: res.data.data });
            }
        } catch (error) {
            set({ globalError: "Failed to fetch users" });
        } finally {
            set({ isLoadingUsers: false });
        }
    },

    toggleBlockStatus: async (userId) => {
        try {
            const res = await axios.patch(`/admin/block/${userId}`);
            if (res.data.status === "success") {
                const updatedUsers = get().users.map(u => 
                    u._id === userId ? { ...u, isBlocked: !u.isBlocked } : u
                );
                set({ users: updatedUsers, globalSuccess: res.data.message });
            }
        } catch (error) {
            set({ globalError: "Failed to update user block status" });
        }
    },

    deleteUser: async (userId) => {
        try {
            const res = await axios.delete(`/admin/delete/${userId}`);
            if (res.data.status === "success") {
                set({ 
                    users: get().users.filter(u => u._id !== userId),
                    globalSuccess: "User deleted successfully" 
                });
            }
        } catch (error) {
            set({ globalError: "Failed to delete user" });
        }
    }
}));

export default useAdminStore;
