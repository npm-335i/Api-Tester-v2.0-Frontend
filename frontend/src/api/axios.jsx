import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "https://api-tester-v2-0-backend.vercel.app/api",
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;