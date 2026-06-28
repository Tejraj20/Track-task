import axios from "axios";
import { auth } from "../lib/firebase";

// Create a pre-configured Axios instance for API requests
const axiosInstance = axios.create({
  baseURL: "",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to append authorization header
axiosInstance.interceptors.request.use(
  async (config) => {
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        // Force refresh if token is close to expiry
        const token = await currentUser.getIdToken(true);
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.error("Error setting Authorization header:", err);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle unified error messages
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMsg =
      error.response?.data?.message ||
      error.message ||
      "An error occurred during communication with the server.";
    return Promise.reject(new Error(errorMsg));
  }
);

export default axiosInstance;
