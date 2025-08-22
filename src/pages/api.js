import axios from "axios";

// 기본 URL 설정
const api = axios.create({
  baseURL: "http://localhost:8080", // json-server의 기본 경로를 설정
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
