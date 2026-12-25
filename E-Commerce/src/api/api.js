import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.DEV
        ? "http://localhost:8080/api"
        : "https://shopsphere-9rl6.onrender.com/api",
});

// Automatically attach JWT
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default API;