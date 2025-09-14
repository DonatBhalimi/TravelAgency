import instance from "../custom-axios/axios";
import axios from "axios";

export const registerUser = async (userData) => {
    return instance.post(`/auth/register`, userData);
};

export const loginUser = async (loginData) => {
    return instance.post(`/auth/login`, loginData);
};

export const logoutUser = async () => {
    return instance.post(`/auth/logout`);
};

instance.interceptors.request.use((config) => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});