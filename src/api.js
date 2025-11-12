// src/api.js
import axios from "axios";

// ✅ Create a reusable Axios instance for your entire app
// You can import this 'api' in any component (Register, Login, Dashboard)
const api = axios.create({
  // ⚙️ Backend Base URL (local for now)
  baseURL: "http://localhost:5000/api", // 🖥️ change this later after deploying backend to Render
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Optional: Automatically attach JWT token if logged in
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // token saved in login
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // attach token to header
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
