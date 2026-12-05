// Toggle Password Visibility
document.querySelectorAll(".toggle-password").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    input.type = input.type === "password" ? "text" : "password";
  });
});

// Login Validation & Redirect
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    showLoginMessage("Please enter both email and password.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showLoginMessage("Please enter a valid email address (e.g., name@gmail.com).", "error");
    return;
  }

  if (!isStrongPassword(password)) {
    showLoginMessage(
      "Password must be at least 8 characters with uppercase, lowercase, number, and special character.",
      "error"
    );
    return;
  }

  const savedUser = JSON.parse(localStorage.getItem("fittrack_user"));

  if (!savedUser || savedUser.email !== email) {
    showLoginMessage("No account found with this email. Please create an account first.", "error");
    return;
  }

  if (savedUser.password !== password) {
    showLoginMessage("Incorrect password. Please try again.", "error");
    return;
  }

  localStorage.setItem("fittrack_logged_in", "true");
  window.location.href = "dashboard.html";
});

function showLoginMessage(text, type) {
  loginMessage.textContent = text;
  loginMessage.className = `form-message ${type}`;
}