const BASE_URL = "https://your-backend-url.onrender.com/api";

// GET TOKEN
export const getToken = () => localStorage.getItem("token");

// HEADERS
export const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`,
});