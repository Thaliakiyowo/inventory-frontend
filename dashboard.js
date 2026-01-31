// Dashboard Handler

let appData = {
  user: null,
  categories: [],
  items: [],
  stats: {},
};

// Format currency (Rupiah)
function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

// Load Bootstrap Data
async function loadBootstrapData() {
  try {
    console.log("Loading bootstrap data...");

    const response = await API.getBootstrap();

    if (response.success) {
      appData = response.data;
      console.log("Bootstrap data loaded:", appData);

      // Update UI
      updateDashboard();

      return appData;
    } else {
      throw new Error("Failed to load bootstrap data");
    }
  } catch (error) {
    console.error("Bootstrap error:", error);

    // If unauthorized, redirect to login
    if (
      error.message.includes("token") ||
      error.message.includes("authorization")
    ) {
      removeAuthToken();
      window.location.href = "login.html";
    } else {
      alert("Failed to load data: " + error.message);
    }
  }
}

// Update Dashboard UI
function updateDashboard() {
  // Update user info
  updateUserInfo();

  // Update statistics cards
  updateStatistics();

  // Update categories list
  updateCategoriesList();

  // Update items table
  updateItemsTable();
}

// Update user info in navbar/header
function updateUserInfo() {
  const userElements = document.querySelectorAll(
    ".user-name, [data-user-name]",
  );
  userElements.forEach((el) => {
    el.textContent = appData.user?.username || "User";
  });

  console.log("User info updated:", appData.user?.username);
}

// Update statistics cards
function updateStatistics() {
  const stats = appData.stats;

  // Total Categories
  const totalCategoriesEl = document.getElementById("totalCategories");
  if (totalCategoriesEl) {
    totalCategoriesEl.textContent = stats.totalCategories || 0;
  }

  // Total Items
  const totalItemsEl = document.getElementById("totalItems");
  if (totalItemsEl) {
    totalItemsEl.textContent = stats.totalItems || 0;
  }

  // Total Value
  const totalValueEl = document.getElementById("totalValue");
  if (totalValueEl) {
    totalValueEl.textContent = formatCurrency(stats.totalValue || 0);
  }

  // Active Categories
  const activeCategoriesEl = document.getElementById("activeCategories");
  if (activeCategoriesEl) {
    activeCategoriesEl.textContent = stats.activeCategories || 0;
  }

  console.log("Statistics updated:", stats);
}

// Update categories list
function updateCategoriesList() {
  const categoriesContainer = document.getElementById("categoriesList");
  if (!categoriesContainer) return;

  if (appData.categories.length === 0) {
    categoriesContainer.innerHTML = `
      <div class="alert alert-info">
        <i class="fas fa-info-circle me-2"></i>
        No categories found. Create your first category!
      </div>
    `;
    return;
  }

  let html = '<div class="row">';

  appData.categories.forEach((category) => {
    html += `
      <div class="col-md-6 col-lg-4 mb-3">
        <div class="card border-start border-4" style="border-color: ${category.color} !important;">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <h5 class="card-title mb-1">${category.name}</h5>
                <p class="card-text text-muted small">${category.description || "No description"}</p>
              </div>
              <span class="badge bg-primary rounded-pill">${category.itemCount}</span>
            </div>
            <div class="mt-2">
              <small class="text-muted">
                <i class="fas fa-box me-1"></i>${category.itemCount} items
              </small>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  html += "</div>";
  categoriesContainer.innerHTML = html;

  console.log("Categories list updated:", appData.categories.length);
}

// Update items table
function updateItemsTable() {
  const tableBody = document.getElementById("itemsTableBody");
  if (!tableBody) return;

  if (appData.items.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-4">
          <i class="fas fa-inbox fa-3x text-muted mb-3"></i>
          <p class="text-muted">No items found. Add your first item!</p>
        </td>
      </tr>
    `;
    return;
  }

  let html = "";

  appData.items.forEach((item, index) => {
    const totalValue = item.quantity * item.price;
    const categoryName = item.categoryId?.name || "Uncategorized";
    const categoryColor = item.categoryId?.color || "#6c757d";

    html += `
      <tr>
        <td>${index + 1}</td>
        <td>
          <strong>${item.name}</strong>
          ${item.description ? `<br><small class="text-muted">${item.description}</small>` : ""}
        </td>
        <td>
          <span class="badge" style="background-color: ${categoryColor};">
            ${categoryName}
          </span>
        </td>
        <td class="text-end">${item.quantity}</td>
        <td class="text-end">${formatCurrency(item.price)}</td>
        <td class="text-end"><strong>${formatCurrency(totalValue)}</strong></td>
      </tr>
    `;
  });

  tableBody.innerHTML = html;

  console.log("Items table updated:", appData.items.length);
}

// Handle Logout
function handleLogout() {
  if (confirm("Are you sure you want to logout?")) {
    API.logout();
  }
}

// Initialize Dashboard
document.addEventListener("DOMContentLoaded", async function () {
  // Check authentication
  requireAuth();

  // Show loading state
  const mainContent = document.getElementById("mainContent");
  if (mainContent) {
    mainContent.innerHTML = `
      <div class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3 text-muted">Loading your data...</p>
      </div>
    `;
  }

  // Load bootstrap data
  await loadBootstrapData();

  // Clear loading state
  if (mainContent) {
    mainContent.innerHTML = "";
  }

  // Setup logout buttons
  const logoutButtons = document.querySelectorAll("[data-logout], .logout-btn");
  logoutButtons.forEach((btn) => {
    btn.addEventListener("click", handleLogout);
  });

  console.log("Dashboard initialized successfully");
});
