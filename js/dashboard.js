// Load Logged-In User Info
const savedUser = JSON.parse(localStorage.getItem("fittrack_user"));
const fullName = savedUser && savedUser.fullName ? savedUser.fullName : "Utkarsh Kumar";
const firstName = fullName.split(" ")[0];

// Generate Initials (e.g., "Utkarsh Kumar" -> "UK")
const nameParts = fullName.trim().split(" ");
const initials =
  nameParts.length > 1
    ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
    : nameParts[0].slice(0, 2).toUpperCase();

// Dynamic Time-of-Day Greeting
const hour = new Date().getHours();
let greetingText = "Good Evening";
if (hour < 12) {
  greetingText = "Good Morning";
} else if (hour < 17) {
  greetingText = "Good Afternoon";
}

document.getElementById("greetingHeading").textContent = `${greetingText}, ${firstName} 👋`;
document.getElementById("userFullName").textContent = fullName;
document.getElementById("userInitials").textContent = initials;

// Format Today's Date
const today = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
});
document.getElementById("currentDate").textContent = today.toUpperCase();

// Mobile Sidebar Toggle
const sidebar = document.getElementById("sidebar");
document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

// Logout Redirect
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("fittrack_logged_in");
  window.location.href = "login.html";
});