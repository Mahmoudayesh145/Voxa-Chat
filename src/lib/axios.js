import axios from "axios";

const axiosInstance = axios.create({
    baseURL: process.env.NODE_ENV === "development" ? "http://localhost:5000/api" : "https://voxa-chat-backend-production.up.railway.app/api",
    withCredentials: true
});

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 403 && error.response?.data?.action === "BLOCKED") {
            const useAuthStore = require("../stores/useAuthStore").default;
            useAuthStore.getState().setGlobalError(error.response.data.message);
            useAuthStore.setState({ User: null });
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;