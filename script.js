/**
 * User Management System - JavaScript Frontend
 * Communicates with PHP API endpoints
 */

const API_BASE = "api.php"

// Debug mode
console.log("Script loaded. API_BASE:", API_BASE)

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeScript)
} else {
  initializeScript()
}

function initializeScript() {
  console.log("DOM ready. Initializing...")
  
  // Load initial stats
  loadStats()
  
  // Tab switching
  const tabBtns = document.querySelectorAll(".tab-btn")
  console.log("Found", tabBtns.length, "tab buttons")
  
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabName = btn.dataset.tab
      console.log("Tab clicked:", tabName)
      switchTab(tabName)
    })
  })
}

function switchTab(tabName) {
  // Hide all tabs
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active")
  })
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active")
  })

  // Show selected tab
  document.getElementById(tabName).classList.add("active")
  document.querySelector(`[data-tab="${tabName}"]`).classList.add("active")

  // Load data for specific tabs
  if (tabName === "overview") loadStats()
  if (tabName === "all-users") loadAllUsers()
  if (tabName === "admins") loadUsersByRole("admin")
  if (tabName === "agents") loadAgents()
  if (tabName === "players") loadPlayers()
  if (tabName === "managers") loadUsersByRole("club_manager")
  if (tabName === "contracts") loadContracts()
}

// Load statistics
async function loadStats() {
  try {
    console.log("Loading stats from:", `${API_BASE}?action=get_stats`)
    const response = await fetch(`${API_BASE}?action=get_stats`)
    console.log("Response status:", response.status, response.statusText)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const text = await response.text()
    console.log("Raw response:", text)
    
    const result = JSON.parse(text)
    console.log("Stats result:", result)

    if (result.success) {
      const statsHtml = result.data
        .map(
          (stat) => `
                <div class="stat-card ${stat.role}">
                    <div class="stat-info">
                        <h3>${formatRole(stat.role)}</h3>
                        <div class="stat-number">${stat.count}</div>
                    </div>
                </div>
            `,
        )
        .join("")

      document.getElementById("statsContainer").innerHTML = statsHtml
    } else {
      console.error("API error:", result.error)
      document.getElementById("statsContainer").innerHTML = `<div class="stat-card error">Error: ${result.error || 'Unknown error'}</div>`
    }
  } catch (error) {
    console.error("Error loading stats:", error)
    document.getElementById("statsContainer").innerHTML = `<div class="stat-card error">Failed to load: ${error.message}</div>`
  }
}

// Load all users
async function loadAllUsers() {
  try {
    const response = await fetch(`${API_BASE}?action=get_users`)
    const result = await response.json()

    if (result.success) {
      const html = result.data
        .map(
          (user) => `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.username}</td>
                    <td>${user.email}</td>
                    <td>${user.first_name} ${user.last_name}</td>
                    <td><span class="badge badge-${user.role}">${formatRole(user.role)}</span></td>
                    <td><span class="badge badge-${user.status}">${user.status}</span></td>
                    <td>${formatDate(user.created_at)}</td>
                    <td>
                        <button class="btn btn-danger" onclick="deleteUser(${user.id})">Delete</button>
                    </td>
                </tr>
            `,
        )
        .join("")

      document.getElementById("allUsersBody").innerHTML = html
    }
  } catch (error) {
    console.error("Error loading users:", error)
  }
}

// Load users by role
async function loadUsersByRole(role) {
  try {
    const response = await fetch(`${API_BASE}?action=get_users&role=${role}`)
    const result = await response.json()

    if (result.success) {
      const bodyId = role === "admin" ? "adminsBody" : "managersBody"
      const html = result.data
        .map(
          (user) => `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.username}</td>
                    <td>${user.email}</td>
                    <td>${user.first_name} ${user.last_name}</td>
                    <td>${user.phone || "N/A"}</td>
                    <td>${formatDate(user.created_at)}</td>
                    <td>
                        <button class="btn btn-danger" onclick="deleteUser(${user.id})">Delete</button>
                    </td>
                </tr>
            `,
        )
        .join("")

      document.getElementById(bodyId).innerHTML = html
    }
  } catch (error) {
    console.error("Error loading users:", error)
  }
}

// Load agents with details
async function loadAgents() {
  try {
    const response = await fetch(`${API_BASE}?action=get_agents`)
    const result = await response.json()

    if (result.success) {
      const html = result.data
        .map(
          (agent) => `
                <tr>
                    <td>${agent.id}</td>
                    <td>${agent.first_name} ${agent.last_name}</td>
                    <td>${agent.email}</td>
                    <td>${agent.agency_name || "N/A"}</td>
                    <td>${agent.commission_rate ? agent.commission_rate + "%" : "N/A"}</td>
                    <td><span class="badge ${agent.verified ? "badge-active" : "badge-inactive"}">${agent.verified ? "Yes" : "No"}</span></td>
                    <td>
                        <button class="btn btn-danger" onclick="deleteUser(${agent.id})">Delete</button>
                    </td>
                </tr>
            `,
        )
        .join("")

      document.getElementById("agentsBody").innerHTML = html
    }
  } catch (error) {
    console.error("Error loading agents:", error)
  }
}

// Load players with details
async function loadPlayers() {
  try {
    const response = await fetch(`${API_BASE}?action=get_players`)
    const result = await response.json()

    if (result.success) {
      const html = result.data
        .map(
          (player) => `
                <tr>
                    <td>${player.id}</td>
                    <td>${player.first_name} ${player.last_name}</td>
                    <td>${player.email}</td>
                    <td>${player.position || "N/A"}</td>
                    <td>${player.nationality || "N/A"}</td>
                    <td>${player.agency_name || "N/A"}</td>
                    <td>${player.club_name || "N/A"}</td>
                    <td>
                        <button class="btn btn-danger" onclick="deleteUser(${player.id})">Delete</button>
                    </td>
                </tr>
            `,
        )
        .join("")

      document.getElementById("playersBody").innerHTML = html
    }
  } catch (error) {
    console.error("Error loading players:", error)
  }
}

// Load contracts
async function loadContracts() {
  try {
    const response = await fetch(`${API_BASE}?action=get_contracts`)
    const result = await response.json()

    if (result.success) {
      const html = result.data
        .map(
          (contract) => `
                <tr>
                    <td>${contract.id}</td>
                    <td>${contract.agent_name || "N/A"}</td>
                    <td>${contract.player_name || "N/A"}</td>
                    <td>${contract.club_name || "N/A"}</td>
                    <td>${formatDate(contract.start_date)}</td>
                    <td>${contract.end_date ? formatDate(contract.end_date) : "N/A"}</td>
                    <td>${contract.salary ? "$" + formatNumber(contract.salary) : "N/A"}</td>
                    <td><span class="badge badge-${contract.status}">${contract.status}</span></td>
                    <td>
                        <button class="btn btn-danger" onclick="deleteContract(${contract.id})">Delete</button>
                    </td>
                </tr>
            `,
        )
        .join("")

      document.getElementById("contractsBody").innerHTML = html
    }
  } catch (error) {
    console.error("Error loading contracts:", error)
  }
}

// Add user form submission
document.getElementById("addUserForm")?.addEventListener("submit", async (e) => {
  e.preventDefault()

  const formData = new FormData(e.target)
  const data = Object.fromEntries(formData)

  try {
    const response = await fetch(`${API_BASE}?action=create_user`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })

    const result = await response.json()
    const messageDiv = document.getElementById("formMessage")

    if (result.success) {
      messageDiv.className = "form-message success"
      messageDiv.textContent = "User created successfully!"
      e.target.reset()
      setTimeout(() => loadAllUsers(), 1500)
    } else {
      messageDiv.className = "form-message error"
      messageDiv.textContent = "Error: " + result.error
    }
  } catch (error) {
    console.error("Error creating user:", error)
    document.getElementById("formMessage").className = "form-message error"
    document.getElementById("formMessage").textContent = "An error occurred"
  }
})

// Delete user
async function deleteUser(id) {
  if (!confirm("Are you sure you want to delete this user?")) return

  try {
    const response = await fetch(`${API_BASE}?action=delete_user&id=${id}`, {
      method: "DELETE",
    })

    const result = await response.json()
    if (result.success) {
      alert("User deleted successfully")
      location.reload()
    }
  } catch (error) {
    console.error("Error deleting user:", error)
    alert("Error deleting user")
  }
}

// Delete contract (placeholder)
function deleteContract(id) {
  alert("Contract deletion not yet implemented")
}

// Utility functions
function formatRole(role) {
  return role
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

function formatNumber(num) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num)
}

// Load initial data
loadStats()
