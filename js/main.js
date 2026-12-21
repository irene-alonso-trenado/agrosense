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

// 5. Water savings calculator (Product page)
const calcForm = document.getElementById("calc-form");
if (calcForm) {
  const WATER_PRICE = 0.45; // euros per cubic metre (estimate)
  const KIT_PRICE = 249;    // one sensor kit covers up to 5 hectares
  const hectaresInput = document.getElementById("hectares");
  const cropSelect = document.getElementById("crop");
  const methodSelect = document.getElementById("method");

  function recommendPlan(hectares) {
    if (hectares <= 5) return { label: "Starter (€19/month)", monthly: 19 };
    if (hectares <= 20) return { label: "Pro (€49/month)", monthly: 49 };
    return { label: "Cooperative (custom, from €99/month)", monthly: 99 };
  }

  function formatNumber(value) {
    return Math.round(value).toLocaleString("en-GB");
  }

  function calculate() {
    const hectares = Number(hectaresInput.value);
    const waterPerHectare = Number(cropSelect.value); // m³ per hectare per year
    const savingPercent = Math.round(Number(methodSelect.value) * 100); // 0.35 means 35%
    const currentWater = hectares * waterPerHectare;
    const savedWater = currentWater * savingPercent / 100;
    const savedMoney = savedWater * WATER_PRICE;
    const plan = recommendPlan(hectares);
    const firstYearCost = Math.ceil(hectares / 5) * KIT_PRICE + plan.monthly * 12;
    const paybackMonths = firstYearCost / (savedMoney / 12);

    document.getElementById("hectares-value").textContent = hectares + " ha";
    document.getElementById("res-current").textContent = formatNumber(currentWater) + " m³";
    document.getElementById("res-saved").textContent = formatNumber(savedWater) + " m³";
    document.getElementById("res-money").textContent = "€" + formatNumber(savedMoney);
    document.getElementById("res-payback").textContent = paybackMonths.toFixed(1) + " months";
    document.getElementById("res-plan").textContent = plan.label;
  }

  calcForm.addEventListener("input", calculate); // recalculate on every change
  calculate(); // first calculation
}
