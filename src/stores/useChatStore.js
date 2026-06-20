import {create} from 'zustand';
import axios from '../lib/axios';
import useAuthStore from './useAuthStore';
import notificationSound from '../assets/sound.mpeg';

const useChatStore = create((set, get) => ({

    allContacts: [],
    allChats: [],
    selectedUser: null,
    messages: [],
    activeTab: "chats",
    isUserLoading: false,
    isMessagesLoading: false,
    isSendingMessage: false,
    isSoundEnabled: localStorage.getItem("soundEnabled") === "true",
    globalError: null,
    isProfileOpen: false,
    
    toggleSound:  () => {
        const newSoundState = !useChatStore.getState().isSoundEnabled;
        localStorage.setItem("soundEnabled", newSoundState);
        set({ isSoundEnabled: newSoundState });
    },

    clearError: () => set({ globalError: null }),

    setActiveTab: (tab) => set({ activeTab: tab }),

    setSelectedUser: (user) => set({ selectedUser: user, isProfileOpen: false }),

    openProfile: () => set({ isProfileOpen: true, selectedUser: null }),
    closeProfile: () => set({ isProfileOpen: false }),

    getAllContacts: async () => {
        set({ isUserLoading: true, globalError: null });
        try {
            const res = await axios.get("/messages/contacts");
            if (res.data.status !== "success") throw new Error("Failed to fetch contacts");
            set({ allContacts: res.data.data });
        } catch (err) {
            console.error("Error fetching contacts:", err);
            set({ globalError: "Failed to fetch contacts. Please try again." });
        } finally {
            set({ isUserLoading: false });
        }
    },

    getMyChatPartners: async () => {
        set({ isUserLoading: true, globalError: null });
        try {
            const res = await axios.get("/messages/chats");
            if (res.data.status !== "success") throw new Error("Failed to fetch chat partners");
            set({ allChats: res.data.data });
        } catch (err) {
            console.error("Error fetching chat partners:", err);
            set({ globalError: "Failed to fetch chat partners. Please try again." });
        } finally {
            set({ isUserLoading: false });
        }
    },

    getMessages: async (userId) => {
        set({ isMessagesLoading: true, globalError: null });
        try {
            const res = await axios.get(`/messages/${userId}`);
            if (res.data.status !== "success") throw new Error("Failed to fetch messages");
            set({ messages: res.data.data });
        } catch (err) {
            console.error("Error fetching messages:", err);
            set({ globalError: "Failed to fetch messages. Please try again." });
        } finally {
            set({ isMessagesLoading: false });
        }
    },

    sendMessage: async (userId, formData) => {
        set({ isSendingMessage: true, globalError: null });
        try {
            const res = await axios.post(`/messages/send/${userId}`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            if (res.data.status !== "success") throw new Error("Failed to send message");
            const newMsg = res.data.data;
            set({ messages: [...get().messages, newMsg] });

            if (get().isSoundEnabled) {
                const audio = new Audio(notificationSound);
                audio.play().catch(e => console.error("Audio playback failed:", e));
            }

            // Instantly update the sidebar's last message
            const currentChats = get().allChats;
            const chatIndex = currentChats.findIndex(c => c._id === userId);
            if (chatIndex !== -1) {
                const updatedChats = [...currentChats];
                updatedChats[chatIndex] = {
                    ...updatedChats[chatIndex],
                    lastMessage: newMsg
                };
                // Move this chat to the top of the list
                const chat = updatedChats.splice(chatIndex, 1)[0];
                updatedChats.unshift(chat);
                set({ allChats: updatedChats });
            } else {
                // If this is a brand new chat, fetch the list
                get().getMyChatPartners();
            }
        } catch (err) {
            console.error("Error sending message:", err);
            let errMsg = err.response?.data?.message || err.message || "An unexpected error occurred.";
            if (err.response?.data?.errors && Array.isArray(err.response.data.errors)) {
                errMsg = err.response.data.errors[0].msg;
            }
            set({ globalError: errMsg });
        } finally {
            set({ isSendingMessage: false });
        }
    },

    subscribeToMessages: () => {
        const socket = useAuthStore.getState().socket;
        if (!socket) return;

        socket.on("newMessage", (newMessage) => {
            const selectedUser = get().selectedUser;
            // Only add message to view if it belongs to current active chat
            if (selectedUser && (newMessage.sender._id === selectedUser._id || newMessage.sender === selectedUser._id)) {
                set({ messages: [...get().messages, newMessage] });
            }

            if (get().isSoundEnabled) {
                const audio = new Audio(notificationSound);
                audio.play().catch(e => console.error("Audio playback failed:", e));
            }

            // Also update the sidebar
            const currentChats = get().allChats;
            const chatUserId = newMessage.sender._id || newMessage.sender;
            const chatIndex = currentChats.findIndex(c => c._id === chatUserId);
            
            if (chatIndex !== -1) {
                const updatedChats = [...currentChats];
                updatedChats[chatIndex] = {
                    ...updatedChats[chatIndex],
                    lastMessage: newMessage
                };
                const chat = updatedChats.splice(chatIndex, 1)[0];
                updatedChats.unshift(chat);
                set({ allChats: updatedChats });
            } else {
                get().getMyChatPartners();
            }
        });
    },

    unsubscribeFromMessages: () => {
        const socket = useAuthStore.getState().socket;
        if (!socket) return;
        socket.off("newMessage");
    }

}));

export default useChatStore;