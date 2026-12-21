// ===== AgroSense - main.js =====
// All scripts run in the browser. No backend and no private keys.
// 1. Dark mode (all pages). The choice is remembered with localStorage.
const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
function applyTheme(theme) {
 root.setAttribute("data-theme", theme);
 if (themeToggle) {
21 / 103
 themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
 }
}
applyTheme(localStorage.getItem("agrosense-theme") || "light");
if (themeToggle) {
 themeToggle.addEventListener("click", () => {
 const newTheme = root.getAttribute("data-theme") === "dark" ? "light" :
"dark";
 applyTheme(newTheme);
 localStorage.setItem("agrosense-theme", newTheme);
 });
}
// 2. Mobile navigation menu
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if (navToggle && navLinks) {
 navToggle.addEventListener("click", () => {
 navLinks.classList.toggle("open");
 });
}
// 3. Current year in the footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
 yearSpan.textContent = new Date().getFullYear();
}
