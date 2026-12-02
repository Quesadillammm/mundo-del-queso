import axios from "axios";

const TOKEN_KEY = "queso_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
};

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 15000,
});

http.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";
    if (status === 401 && !url.includes("/auth/login") && !url.includes("/auth/register")) {
      localStorage.removeItem(TOKEN_KEY);
      window.dispatchEvent(new Event("queso:session-expired"));
    }
    return Promise.reject(error);
  }
);

export function apiError(error, fallback = "Ha ocurrido un error. Inténtalo de nuevo.") {
  return {
    message: error.response?.data?.message || error.message || fallback,
    errors: error.response?.data?.errors || {},
  };
}

export default http;
