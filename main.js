const correctUsername = "admin"
const correctPassword = "123password"

const loginForm = document.getElementById("login-form")
const userNameInput = document.getElementById("uname")
const passwordInput = document.getElementById("pwd")

const errorModal = document.querySelector(".modal")
const tryAgainButton = document.querySelector(".modal .btn")

function hideModal() {
  if (errorModal) {
    errorModal.style.display = "none"
  }
}

function showModal() {
  if (errorModal) {
    errorModal.style.display = "block"
  }
}

function dismissModal() {
  hideModal()
}

function validateLogin() {
  if (!userNameInput || !passwordInput) return

  const username = userNameInput.value.trim() 
  const password = passwordInput.value

  if (username === correctUsername && password === correctPassword) {
    window.location.href = "index.html"
  } else {
    showModal()
  }
}

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault()
    validateLogin()
  })
}

const FADE_MS = 500 
let hideListTimer = null

function toggleNav() {
  const sidebar = document.querySelector(".nav-sidebar")
  const toggleButton = document.querySelector(".btn-toggle-nav")

  if (!sidebar || !toggleButton) {
    return
  }

  const list = sidebar.querySelector("ul")
  const items = sidebar.querySelectorAll("ul li a, ul li span")
  const isOpen = sidebar.classList.contains("active")

  clearTimeout(hideListTimer)

  if (isOpen) {
    sidebar.classList.remove("active")
    toggleButton.classList.remove("active")
    sidebar.style.width = "50px"
    toggleButton.style.transform = "rotate(0deg)"
    items.forEach(function (item) {
      item.style.opacity = "0"
    })
    hideListTimer = setTimeout(function () {
      if (list) list.style.visibility = "hidden"
    }, FADE_MS)
  } else {
    sidebar.classList.add("active")
    toggleButton.classList.add("active")
    sidebar.style.width = "272px"
    toggleButton.style.transform = "rotate(90deg)"
    if (list) list.style.visibility = "visible"
    items.forEach(function (item) {
      item.style.opacity = "1"
    })
  }
}

hideModal()

document.querySelectorAll(".nav-sidebar ul li a, .nav-sidebar ul li span")
  .forEach(function (item) {
    item.style.opacity = "0"
  })

if (tryAgainButton) {
  tryAgainButton.addEventListener("click", dismissModal)
}