// Base URL for API requests
const API_URL = "http://localhost:5006/api";

// DOM elements
const authContainer = document.getElementById("auth-container");
const inventoryContainer = document.getElementById("inventory-container");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const loginContainer = document.getElementById("login-container");
const registerContainer = document.getElementById("register-container");
const showRegisterLink = document.getElementById("show-register");
const showLoginLink = document.getElementById("show-login");
const userInfo = document.getElementById("user-info");
const logoutBtn = document.getElementById("logout-btn");

// Check if user is logged in
function checkAuth() {
  const token = localStorage.getItem("token");

  if (token) {
    // Fetch user info
    fetch(`${API_URL}/users/me`, {
      method: "GET",
      headers: {
        "x-auth-token": token,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Authentication failed");
        }
        return response.json();
      })
      .then((user) => {
        // Show user info
        userInfo.innerHTML = `<p>Welcome, <span>${user.username}</span></p>`;

        // Show inventory container, hide auth container
        authContainer.style.display = "none";
        inventoryContainer.style.display = "block";

        // Load inventory items
        loadItems();
      })
      .catch((error) => {
        console.error("Error checking authentication:", error);
        localStorage.removeItem("token");
        authContainer.style.display = "block";
        inventoryContainer.style.display = "none";
      });
  } else {
    // Not logged in, show auth container
    authContainer.style.display = "block";
    inventoryContainer.style.display = "none";
  }
}

// Register new user
function register(username, password) {
  fetch(`${API_URL}/users/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  })
    .then((response) => {
      if (!response.ok) {
        return response.json().then((data) => {
          throw new Error(data.msg || "Registration failed");
        });
      }
      return response.json();
    })
    .then((data) => {
      // Save token and check auth
      localStorage.setItem("token", data.token);
      checkAuth();

      // Clear form
      registerForm.reset();
    })
    .catch((error) => {
      alert(error.message);
    });
}

// Login user
function login(username, password) {
  fetch(`${API_URL}/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  })
    .then((response) => {
      if (!response.ok) {
        return response.json().then((data) => {
          throw new Error(data.msg || "Login failed");
        });
      }
      return response.json();
    })
    .then((data) => {
      // Save token and check auth
      localStorage.setItem("token", data.token);
      checkAuth();

      // Clear form
      loginForm.reset();
    })
    .catch((error) => {
      alert(error.message);
    });
}

// Logout user
function logout() {
  localStorage.removeItem("token");
  checkAuth();
}

// Event Listeners
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;
  login(username, password);
});

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("register-username").value;
  const password = document.getElementById("register-password").value;
  register(username, password);
});

showRegisterLink.addEventListener("click", (e) => {
  e.preventDefault();
  loginContainer.style.display = "none";
  registerContainer.style.display = "block";
});

showLoginLink.addEventListener("click", (e) => {
  e.preventDefault();
  registerContainer.style.display = "none";
  loginContainer.style.display = "block";
});

logoutBtn.addEventListener("click", logout);
