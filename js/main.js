function validateForm() {
  const fname = document.forms["myForm"] ? document.forms["myForm"]["fname"] : null;
  if (!fname || fname.value.trim() === "") {
    alert("Name must be filled out");
    return false;
  }
  return true;
}

const loginForm = document.getElementById("login-form");
const feedback = document.getElementById("feedbackMessage");
const usernameInput = document.getElementById("uname");
const passwordInput = document.getElementById("pwd");
const errorModal = document.querySelector(".modal");
const closeModalBtn = document.querySelector(".modal .btn");
const sidebar = document.querySelector(".nav-sidebar");
const sidebarUl = document.querySelector(".nav-sidebar ul");
const toggleBtn = document.querySelector(".btn-toggle-nav");

const validUser = "admin";
const validPass = "1234";
let toggleNavStatus = false;

// Hide modal on initial load to match your current CSS
if (errorModal) {
  errorModal.style.display = "none";
}

function showModal() {
  if (errorModal) {
    errorModal.style.display = "block";
    errorModal.classList.add("show");
  }
}

function dismissModal() {
  if (errorModal) {
    errorModal.style.display = "none";
    errorModal.classList.remove("show");
  }
}

function validateLogin(event) {
  if (event) {
    event.preventDefault();
  }

  const username = usernameInput ? usernameInput.value.trim() : "";
  const password = passwordInput ? passwordInput.value.trim() : "";

  if (username === "" || password === "") {
    if (feedback) {
      feedback.textContent = "Please enter both a username and password.";
      feedback.style.color = "red";
    }
    showModal();
  } else if (username === validUser && password === validPass) {
    if (feedback) {
      feedback.textContent = "Login successful!";
      feedback.style.color = "green";
    }
    alert("Login successful!");
  } else {
    if (feedback) {
      feedback.textContent = "Invalid username or password. Please try again.";
      feedback.style.color = "red";
    }
    showModal();
  }
}

if (loginForm) {
  loginForm.addEventListener("submit", validateLogin);
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", dismissModal);
}

if (errorModal) {
  errorModal.addEventListener("click", function (event) {
    if (event.target === errorModal) {
      dismissModal();
    }
  });
}

function toggleNav() {
  if (!sidebar || !sidebarUl) return;

  if (toggleNavStatus === false) {
    sidebarUl.style.visibility = "visible";
    sidebar.style.width = "272px";
    sidebar.classList.add("open");
    toggleNavStatus = true;
  } else {
    sidebar.style.width = "50px";
    sidebarUl.style.visibility = "hidden";
    sidebar.classList.remove("open");
    toggleNavStatus = false;
  }
}
