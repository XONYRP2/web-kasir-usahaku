import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
    Accept:"application/json",
  },
  withCredentials: false, // jika perlu cookie
});

// interceptors (opsional)
api.interceptors.request.use(

  function (config) {
    const token =localStorage.getItem("accesstoken")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  function (error) {
    return Promise.reject(error)
  }
  );

export default api


