// API Service Layer
const API = {
  // Generic API call function
  async request(endpoint, options = {}) {
    const url = `${API_CONFIG.BASE_URL}${endpoint}`;
    const token = getAuthToken();

    const defaultHeaders = {
      "Content-Type": "application/json",
    };

    if (token) {
      defaultHeaders["x-auth-token"] = token;
    }

    const config = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg || data.message || "Something went wrong");
      }

      return data;
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  },

  // Auth APIs
  async register(username, password) {
    const data = await this.request(API_CONFIG.ENDPOINTS.REGISTER, {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });

    if (data.token) {
      setAuthToken(data.token);
    }

    return data;
  },

  async login(username, password) {
    const data = await this.request(API_CONFIG.ENDPOINTS.LOGIN, {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });

    if (data.token) {
      setAuthToken(data.token);
    }

    return data;
  },

  async getMe() {
    return await this.request(API_CONFIG.ENDPOINTS.ME);
  },

  // Bootstrap API
  async getBootstrap() {
    return await this.request(API_CONFIG.ENDPOINTS.BOOTSTRAP);
  },

  // Categories APIs
  async getCategories() {
    return await this.request(API_CONFIG.ENDPOINTS.CATEGORIES);
  },

  async createCategory(categoryData) {
    return await this.request(API_CONFIG.ENDPOINTS.CATEGORIES, {
      method: "POST",
      body: JSON.stringify(categoryData),
    });
  },

  async updateCategory(id, categoryData) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CATEGORIES}/${id}`, {
      method: "PUT",
      body: JSON.stringify(categoryData),
    });
  },

  async deleteCategory(id) {
    return await this.request(`${API_CONFIG.ENDPOINTS.CATEGORIES}/${id}`, {
      method: "DELETE",
    });
  },

  // Items APIs
  async getItems() {
    return await this.request(API_CONFIG.ENDPOINTS.ITEMS);
  },

  async createItem(itemData) {
    return await this.request(API_CONFIG.ENDPOINTS.ITEMS, {
      method: "POST",
      body: JSON.stringify(itemData),
    });
  },

  async updateItem(id, itemData) {
    return await this.request(`${API_CONFIG.ENDPOINTS.ITEMS}/${id}`, {
      method: "PUT",
      body: JSON.stringify(itemData),
    });
  },

  async deleteItem(id) {
    return await this.request(`${API_CONFIG.ENDPOINTS.ITEMS}/${id}`, {
      method: "DELETE",
    });
  },

  // Logout
  logout() {
    removeAuthToken();
    window.location.href = "login.html";
  },
};
