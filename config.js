// API Configuration
const API_CONFIG = {
  BASE_URL: "http://localhost:5006/api",
  ENDPOINTS: {
    REGISTER: "/users/register",
    LOGIN: "/users/login",
    ME: "/users/me",
    BOOTSTRAP: "/bootstrap",
    CATEGORIES: "/categories",
    ITEMS: "/items",
  },
};

// Local Storage Keys
const STORAGE_KEYS = {
  TOKEN: "auth_token",
  USER: "user_data",
};

// Helper function to get auth token
function getAuthToken() {
  return localStorage.getItem(STORAGE_KEYS.TOKEN);
}

// Helper function to set auth token
function setAuthToken(token) {
  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
}

// Helper function to remove auth token
function removeAuthToken() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
}

// Helper function to check if user is logged in
function isLoggedIn() {
  return !!getAuthToken();
}

// Helper function to redirect if not logged in
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}
