import axios from "axios";

const fallbackUrl = "http://localhost:5000/api";
const baseURL = import.meta.env.VITE_API_URL ?? fallbackUrl;

if (!import.meta.env.VITE_API_URL) {
  console.warn(
    `[task-client] Thiếu biến môi trường VITE_API_URL, dùng tạm ${fallbackUrl}`
  );
}

const api = axios.create({
  baseURL,
  timeout: 10000,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API Error:", err?.response ?? err);
    return Promise.reject(err);
  }
);

export default api;
