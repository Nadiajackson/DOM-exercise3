function validateForm() {
  let x = document.forms["myForm"]["fname"].Value;
  if (x.trim() == "") {
    alert("Name must be filled out");
    return false;
  }
  return true;
}

const loginForm = document.getElementById("loginForm");
const feedback = document.getElementById("feedbackMessage");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
      feedback.textContent = "Please enter both a username and password.";
      feedback.style.color = "red";
    } else if (username === validUser && password === validPass) {
      feedback.textContent = "Login successful!";
      feedback.style.color = "green";
    } else {
      feedback.textContent = "Invalid username or password. Please try again.";
      feedback.style.color = "red";
    }
  });

const sidebar = document.getElementById("sidebar");
    const toggleBtn = document.getElementById("toggleBtn");

    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });

const errorModal = document.getElementById("errorModal");
const closeModalBtn = document.getElementById("closeModalBtn");

const validUser = "admin";
const validPass = "1234";

function showModal() {
errorModal.classList.add("show");
}

function hideModal() {
  errorModal.classList.remove("show");
}

loginForm.addEventListener("submit", function(event) {
  event.preventDefault();

const username = document.getElementById("username").value.trim();
const password = document.getElementById("password").value.trim();

if (username === validUser && password === validPass) {
  alert("Login successful!");
} else {
  showModal();
}
});

closeModalBtn.addEventListener("click", hideModal);
errorModal.addEventListener("click", function(event) {
  if (event.target === errorModal) {
    hideModal();
  }
});

const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", function() {
  sidebar.classList.toggle("open");
});
