import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export function getStoredToken() {
  return localStorage.getItem("hm_token");
}

export function setStoredToken(token) {
  if (!token) localStorage.removeItem("hm_token");
  else localStorage.setItem("hm_token", token);
}

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

