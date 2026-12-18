function validateForm() {
  const fname = document.forms["myForm"] ? document.forms["myForm"]["fname"] : null;
  if (!fname || fname.value.trim() === "") {
    alert("Name must be filled out");
    return false;
  }
  return true;
}

const validUser = "validUser";
const validPass = "....5";
let toggleNavStatus = false;

function showModal() {
  const errorModal = document.querySelector(".modal");
  if (errorModal) {
    errorModal.style.display = "block";
    errorModal.classList.add("show");
  }
}

function dismissModal() {
  const errorModal = document.querySelector(".modal");
  if (errorModal) {
    errorModal.style.display = "none";
    errorModal.classList.remove("show");
  }
}

function validateLogin(event) {
  if (event) {
    event.preventDefault();
  }

  const usernameInput = document.getElementById("uname");
  const passwordInput = document.getElementById("pwd");
  const feedback = document.getElementById("feedbackMessage");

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

function toggleNav() {
  const sidebar = document.querySelector(".nav-sidebar");
  const sidebarUl = document.querySelector(".nav-sidebar ul");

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

document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("login-form");
  const errorModal = document.querySelector(".modal");
  const closeModalBtn = document.querySelector(".modal .btn");

  if (errorModal) {
    errorModal.style.display = "none";
    errorModal.addEventListener("click", function (event) {
      if (event.target === errorModal) {
        dismissModal();
      }
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", validateLogin);
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", dismissModal);
  }
});
