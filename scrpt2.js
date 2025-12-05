// Sample user data
const initialUsers = [
  {
    id: 1,
    firstName: "John",
    lastName: "Administrator",
    username: "admin_john",
    email: "admin@sportssystem.com",
    role: "admin",
    status: "active",
    phone: "+1-555-0100",
  },
  {
    id: 2,
    firstName: "Carlos",
    lastName: "Silva",
    username: "agent_silva",
    email: "silva@agencyworld.com",
    role: "agent",
    status: "active",
    phone: "+1-555-0101",
  },
  {
    id: 3,
    firstName: "Antonio",
    lastName: "Martinez",
    username: "agent_martinez",
    email: "martinez@soccerpro.com",
    role: "agent",
    status: "active",
    phone: "+1-555-0102",
  },
  {
    id: 4,
    firstName: "Michael",
    lastName: "Johnson",
    username: "agent_johnson",
    email: "johnson@elite.com",
    role: "agent",
    status: "active",
    phone: "+1-555-0103",
  },
  {
    id: 5,
    firstName: "Neymar",
    lastName: "Santos",
    username: "player_neymar",
    email: "neymar@players.com",
    role: "player",
    status: "active",
    phone: "+55-11-9999-0001",
  },
  {
    id: 6,
    firstName: "Lionel",
    lastName: "Messi",
    username: "player_messi",
    email: "messi@players.com",
    role: "player",
    status: "active",
    phone: "+54-11-9999-0002",
  },
  {
    id: 7,
    firstName: "Cristiano",
    lastName: "Ronaldo",
    username: "player_ronaldo",
    email: "ronaldo@players.com",
    role: "player",
    status: "active",
    phone: "+351-91-9999-0003",
  },
  {
    id: 8,
    firstName: "Mohamed",
    lastName: "Salah",
    username: "player_salah",
    email: "salah@players.com",
    role: "player",
    status: "active",
    phone: "+20-100-9999-0004",
  },
  {
    id: 9,
    firstName: "Pedro",
    lastName: "Garcia",
    username: "manager_real",
    email: "manager@realmadrid.com",
    role: "club_manager",
    status: "active",
    phone: "+34-91-9999-0005",
  },
  {
    id: 10,
    firstName: "Elena",
    lastName: "Rodriguez",
    username: "manager_barcelona",
    email: "manager@barcelona.com",
    role: "club_manager",
    status: "active",
    phone: "+34-93-9999-0006",
  },
  {
    id: 11,
    firstName: "David",
    lastName: "Wilson",
    username: "manager_man_city",
    email: "manager@mancity.com",
    role: "club_manager",
    status: "active",
    phone: "+44-161-9999-0007",
  },
]

let users = [...initialUsers]
let currentFilter = "all"

// DOM Elements
const addUserBtn = document.getElementById("addUserBtn")
const userFormContainer = document.getElementById("userFormContainer")
const userForm = document.getElementById("userForm")
const tabBtns = document.querySelectorAll(".tab-btn")
const usersTableBody = document.getElementById("usersTableBody")

// Event Listeners
addUserBtn.addEventListener("click", toggleForm)
userForm.addEventListener("submit", handleAddUser)
tabBtns.forEach((btn) => btn.addEventListener("click", handleTabChange))

// Toggle Form Visibility
function toggleForm() {
  userFormContainer.classList.toggle("active")
  if (userFormContainer.classList.contains("active")) {
    addUserBtn.textContent = "Cancel"
  } else {
    addUserBtn.textContent = "+ Add New User"
  }
}

// Handle Add User
function handleAddUser(e) {
  e.preventDefault()

  const newUser = {
    id: users.length + 1,
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    username: document.getElementById("username").value,
    email: document.getElementById("email").value,
    role: document.getElementById("role").value,
    status: document.getElementById("status").value,
    phone: document.getElementById("phone").value,
  }

  users.push(newUser)
  userForm.reset()
  toggleForm()
  renderTable()
}

// Handle Tab Change
function handleTabChange(e) {
  tabBtns.forEach((btn) => btn.classList.remove("active"))
  e.target.classList.add("active")
  currentFilter = e.target.dataset.role
  renderTable()
}

// Render Table
function renderTable() {
  usersTableBody.innerHTML = ""

  const filteredUsers = currentFilter === "all" ? users : users.filter((user) => user.role === currentFilter)

  filteredUsers.forEach((user) => {
    const row = document.createElement("tr")
    row.innerHTML = `
      <td>${user.firstName} ${user.lastName}</td>
      <td>${user.username}</td>
      <td>${user.email}</td>
      <td><span class="badge role-${user.role}">${user.role.replace("_", " ")}</span></td>
      <td><span class="badge status-${user.status}">${user.status}</span></td>
      <td>${user.phone}</td>
      <td><button class="btn btn-danger" onclick="deleteUser(${user.id})">Delete</button></td>
    `
    usersTableBody.appendChild(row)
  })
}

// Delete User
function deleteUser(id) {
  if (confirm("Are you sure you want to delete this user?")) {
    users = users.filter((user) => user.id !== id)
    renderTable()
  }
}

// Initial render
renderTable()
