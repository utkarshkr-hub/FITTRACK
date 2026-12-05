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

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    showLoginMessage("Please enter both email and password.", "error");
    return;
  }

  const savedUser = JSON.parse(localStorage.getItem("fittrack_user"));

  if (savedUser && savedUser.email === email) {
    if (savedUser.password !== password) {
      showLoginMessage("Incorrect password. Please try again.", "error");
      return;
    }
  } else {
    // Create a display name from email if user hasn't signed up yet
    const namePart = email.split("@")[0];
    const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    localStorage.setItem("fittrack_user", JSON.stringify({ fullName: formattedName, email }));
  }

  localStorage.setItem("fittrack_logged_in", "true");
  window.location.href = "dashboard.html";
});

function showLoginMessage(text, type) {
  loginMessage.textContent = text;
  loginMessage.className = `form-message ${type}`;
}