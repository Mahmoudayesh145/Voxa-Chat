import { create } from "zustand";
import axios from "../lib/axios";

const useAuthStore = create((set) => ({
    User: null,
    isCheckingAuth: true,
    isSigningUp: false,
    isUploadingAvatar: false,
    globalError: null,
    globalSuccess: null,

    clearError: () => set({ globalError: null }),
    clearSuccess: () => set({ globalSuccess: null }),
    setGlobalError: (error) => set({ globalError: error }),

    checkAuth: async () => {
        try {
            const res = await axios.get("/auth/check-auth");
            if(res.data.status !== "success") throw new Error("Not authenticated");
            console.log("User authenticated successfully");
            set({ User: res.data.data });
        } catch (err) {
            console.error("Error checking authentication:", err);
            set({ User: null });
        } finally {
                set({ isCheckingAuth: false });
        }
    },

    signup: async (formData,get) => {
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
            set({ User: res.data.data, globalSuccess: "Account created successfully! Welcome!" });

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
    }
}));

export default useAuthStore;


