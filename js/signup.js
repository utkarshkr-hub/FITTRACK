// Toggle Password Visibility
document.querySelectorAll(".toggle-password").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    input.type = input.type === "password" ? "text" : "password";
  });
});

// Signup Validation & Redirect
const signupForm = document.getElementById("signupForm");
const signupMessage = document.getElementById("signupMessage");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const termsChecked = document.getElementById("terms").checked;

  if (!fullName || !email || !password || !confirmPassword) {
    showMessage("Please fill in all fields.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("Please enter a valid email address (e.g., name@gmail.com).", "error");
    return;
  }

  if (!isStrongPassword(password)) {
    showMessage(
      "Password must be at least 8 characters with uppercase, lowercase, number, and special character.",
      "error"
    );
    return;
  }

  if (password !== confirmPassword) {
    showMessage("Passwords do not match.", "error");
    return;
  }

  if (!termsChecked) {
    showMessage("Please agree to the Terms and Conditions.", "error");
    return;
  }

  const userData = { fullName, email, password };
  localStorage.setItem("fittrack_user", JSON.stringify(userData));
  localStorage.setItem("fittrack_logged_in", "true");

  window.location.href = "dashboard.html";
});

function showMessage(text, type) {
  signupMessage.textContent = text;
  signupMessage.className = `form-message ${type}`;
}