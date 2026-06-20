import { create } from "zustand";
import axios from "../lib/axios";
import { io } from "socket.io-client";

const BASE_URL = process.env.NODE_ENV === "development" ? "http://localhost:5000" : "https://voxa-chat-backend-production.up.railway.app";

const useAuthStore = create((set, get) => ({
    User: null,
    AnonymousUser: null,
    userInfoCache: {},
    isCheckingAuth: true,
    isSigningUp: false,
    isLoggingIn: false,
    isLoggingOut: false,
    isUploadingAvatar: false,
    globalError: null,
    globalSuccess: null,
    socket: null,
    onlineUsers: [],

    connectSocket: () => {
        const { User, socket } = get();
        if (!User || socket?.connected) return;

        const newSocket = io(BASE_URL, {
            query: {
                userId: User._id || User.id,
            },
        });
        newSocket.connect();
        set({ socket: newSocket });

        newSocket.on("getOnlineUsers", (userIds) => {
            set({ onlineUsers: userIds });
        });
    },

    disconnectSocket: () => {
        if (get().socket?.connected) {
            get().socket.disconnect();
            set({ socket: null, onlineUsers: [] });
        }
    },

    clearError: () => set({ globalError: null }),
    clearSuccess: () => set({ globalSuccess: null }),
    setGlobalError: (error) => set({ globalError: error }),
    setGlobalSuccess: (message) => set({ globalSuccess: message }),

    checkAuth: async () => {
        try {
            const res = await axios.get("/auth/check-auth");
            if(res.data.status !== "success") throw new Error("Not authenticated");
            console.log("User authenticated successfully");
            set({ User: res.data.data.user });
        } catch (err) {
            console.error("Error checking authentication:", err);
            set({ User: null });
        } finally {
            set({ isCheckingAuth: false });
            if (get().User) {
                get().connectSocket();
            }
        }
    },

    signup: async (formData) => {
        set({ isSigningUp: true, globalError: null });

        try {
            const res = await axios.post("/auth/signup", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });

            if (res.data.status !== "success") {
                throw new Error("Signup failed");
            }

            console.log("User signed up successfully");
            set({ globalSuccess: "Account created successfully! Welcome!" });
            // Fetch user info after signup
            const userInfoRes = await axios.get("/auth/get_user_info");
            set({ User: userInfoRes.data.data });
            get().connectSocket();

        } catch (err) {
            console.error("Error signing up:", err);
            
            // Extract catchy error message
            let errMsg = err.response?.data?.message || err.message || "An unexpected error occurred.";
            
            // Extract from express-validator array if present
            if (err.response?.data?.errors && Array.isArray(err.response.data.errors)) {
                errMsg = err.response.data.errors[0].msg;
            }
            
            set({ globalError: errMsg });
        } finally {
            set({ isSigningUp: false });
        }
    },

    login: async (formData) => {
        set({ isLoggingIn: true, globalError: null });
        try {
            const res = await axios.post("/auth/login", formData);
            if (res.data.status !== "success") {
                throw new Error("Login failed");
            }
            console.log("User logged in successfully");
            set({ globalSuccess: "Logged in successfully! Welcome back!" });
            // Fetch user info after login
            const userInfoRes = await axios.get("/auth/get_user_info");
            set({ User: userInfoRes.data.data });
            get().connectSocket();

        } catch (err) {
            console.error("Error logging in:", err);
            let errMsg = err.response?.data?.message || err.message || "An unexpected error occurred.";
            if (err.response?.data?.errors && Array.isArray(err.response.data.errors)) {
                errMsg = err.response.data.errors[0].msg;
            }
            set({ globalError: errMsg });
        } finally {
            set({ isLoggingIn: false });
        }
    },

    logout: async () => {
        set({ isLoggingOut: true, globalError: null });
        try {
            const res = await axios.post("/auth/logout");
            if (res.data.status !== "success") {
                throw new Error("Logout failed");
            }
            console.log("User logged out successfully");
            set({ User: null, globalSuccess: "Logged out successfully!" });
            get().disconnectSocket();
        } catch (err) {
            console.error("Error logging out:", err);
            let errMsg = err.response?.data?.message || err.message || "An unexpected error occurred.";
            set({ globalError: errMsg });
        } finally {
            set({ isLoggingOut: false });
        }
    },
    
    userInfo: async () => {
        set({ isCheckingAuth: true, globalError: null });
        try {
            const res = await axios.get("/auth/get_user_info");
            if (res.data.status !== "success") {
                throw new Error("Failed to fetch user info");
            }
            console.log("User info fetched successfully");
            set({ User: res.data.data });
        } catch (err) {
            console.error("Error fetching user info:", err);
            let errMsg = err.response?.data?.message || err.message || "An unexpected error occurred.";
            set({ globalError: errMsg });
        } finally {
            set({ isCheckingAuth: false });
        }
    },
    
    IdInfo: async (id) => {
        const cachedUser = useAuthStore.getState().userInfoCache?.[id];
        if (cachedUser) {
            set({ AnonymousUser: cachedUser });
            return cachedUser;
        }

        try {
            const res = await axios.get(`/auth/get_user_info_by_id/${id}`);
            if (res.data.status !== "success") {
                throw new Error("Failed to fetch user info");
            }
            console.log("User info fetched successfully");
            
            // Ensure the user object has _id
            const userData = { ...res.data.data, _id: res.data.data.id || res.data.data._id };
            
            set((state) => ({
                AnonymousUser: userData,
                userInfoCache: {
                    ...state.userInfoCache,
                    [id]: userData,
                },
            }));
            return userData;
        } catch (err) {
            console.error("Error fetching user info:", err);
            let errMsg = err.response?.data?.message || err.message || "An unexpected error occurred.";
            set({ globalError: errMsg });
        }
    },
    
    updateProfile: async (data) => {
        set({ globalError: null });
        try {
            const res = await axios.patch("/auth/update-profile", data);
            if (res.data.status !== "success") {
                throw new Error("Failed to update profile");
            }
            set({ globalSuccess: "Profile updated successfully!" });
            // Refresh user data to get updated info
            await get().userInfo();
            return true;
        } catch (err) {
            console.error("Error updating profile:", err);
            let errMsg = err.response?.data?.message;
            if (!errMsg && err.response?.data?.errors && Array.isArray(err.response.data.errors) && err.response.data.errors.length > 0) {
                errMsg = err.response.data.errors[0].msg;
            }
            errMsg = errMsg || err.message || "An unexpected error occurred.";
            set({ globalError: errMsg });
            return false;
        }
    },

    updateAvatar: async (formData) => {
        set({ globalError: null });
        try {
            const res = await axios.patch("/auth/update-avatar", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            if (res.data.status !== "success") {
                throw new Error("Failed to update avatar");
            }
            set({ globalSuccess: "Avatar updated successfully!" });
            // Refresh user data to get updated avatar
            await get().userInfo();
            return true;
        } catch (err) {
            console.error("Error updating avatar:", err);
            let errMsg = err.response?.data?.message;
            if (!errMsg && err.response?.data?.errors && Array.isArray(err.response.data.errors) && err.response.data.errors.length > 0) {
                errMsg = err.response.data.errors[0].msg;
            }
            errMsg = errMsg || err.message || "An unexpected error occurred.";
            set({ globalError: errMsg });
            return false;
        }
    }
    
}));

export default useAuthStore;


