// ===== AgroSense - main.js =====
// All scripts run in the browser. No backend and no private keys.


// 1. Dark mode (all pages). The choice is remembered with localStorage.
const root = document.documentElement;

const themeToggle = document.querySelector(".theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (themeToggle) {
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

// 4. Field Twin: live digital twin of a farm (Home page)

// Six zones, each one with a simulated soil sensor. Every 2 seconds the loop
// reads all the sensors, applies the irrigation rule and repaints the map.

const twinGrid = document.getElementById("twin-grid");

if (twinGrid) {
  const OPEN_BELOW = 30;        // % moisture: the valve opens below this value
  const CLOSE_ABOVE = 55;       // % moisture: the valve closes above this value
  const LITRES_PER_CYCLE = 120; // water used by one open valve in one cycle
  const TIMER_SHARE = 0.35;     // a fixed timer waters each zone 35% of the time

  const zones = [
    { name: "Zone A · Vineyard", moisture: 44, watering: false },
    { name: "Zone B · Vineyard", moisture: 36, watering: false },
    { name: "Zone C · Olive grove", moisture: 52, watering: false },
    { name: "Zone D · Olive grove", moisture: 31, watering: false },
    { name: "Zone E · Orchard", moisture: 47, watering: false },
    { name: "Zone F · Vegetables", moisture: 40, watering: false }
  ];
  let cycles = 0;
  let litresUsed = 0;

  // Create one box per zone inside the grid
  zones.forEach((zone, i) => {
    const box = document.createElement("div");
    box.className = "zone";
    box.id = "zone-" + i;
    twinGrid.appendChild(box);
  });

  // 15% moisture = brown (hue 20), 70% moisture = green (hue 130)
  function moistureColour(value) {
    const hue = 20 + (value - 15) * 2;
    return `hsl(${hue}, 55%, 30%)`;
  }

  function updateTwin() {
    cycles++;

    zones.forEach((zone, i) => {
      // 1. Read the sensor (simulated): the soil dries, or gets wetter while watering
      if (zone.watering) {
        zone.moisture += Math.random() * 4 + 2;
      } else {
        zone.moisture -= Math.random() * 2.5;
      }
      zone.moisture = Math.min(Math.max(zone.moisture, 15), 70);

      // 2. Decide with the irrigation rule
      if (zone.moisture < OPEN_BELOW) zone.watering = true;
      if (zone.moisture > CLOSE_ABOVE) zone.watering = false;
      if (zone.watering) litresUsed += LITRES_PER_CYCLE;

      // 3. Act: repaint the zone
      const box = document.getElementById("zone-" + i);
      box.style.backgroundColor = moistureColour(zone.moisture);
      box.classList.toggle("watering", zone.watering);
      box.innerHTML = `
        <p class="zone-name">${zone.name}</p>
        <p class="zone-value">${zone.moisture.toFixed(1)}%</p>
        <p class="zone-state">${zone.watering ? "💧 Valve open" : "Valve closed"}</p>`;
    });

    // Farm totals
    const valvesOpen = zones.filter((zone) => zone.watering).length;
    const timerLitres = cycles * zones.length * LITRES_PER_CYCLE * TIMER_SHARE;
    const saving = Math.max(0, (1 - litresUsed / timerLitres) * 100);

    document.getElementById("twin-readings").textContent = (cycles * zones.length).toLocaleString("en-GB");
    document.getElementById("twin-valves").textContent = valvesOpen + " / " + zones.length;
    document.getElementById("twin-litres").textContent = litresUsed.toLocaleString("en-GB") + " L";
    document.getElementById("twin-saving").textContent = saving.toFixed(0) + "%";
    document.getElementById("twin-time").textContent = new Date().toLocaleTimeString("en-GB");
  }

  updateTwin();                  // first reading
  setInterval(updateTwin, 2000); // then one cycle every 2 seconds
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

// 6. Contact form: display accessible feedback without sending or storing data.

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const confirmation = document.getElementById("form-success");
  const requiredFields = contactForm.querySelectorAll("[required]");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Return a message for missing or malformed input, ignoring outer spaces.
  function GetError(field) {
    const value = field.value.trim();
    let message = "";

    if (field.id === "name" && value.length < 2) {
      message = "Please enter your full name.";
    } else if (field.id === "email" && (field.validity.typeMismatch || !emailPattern.test(value))) {
      message = "Enter a valid email address, such as jane@farm.com.";
    } else if (field.id === "topic" && !value) {
      message = "Please choose an option.";
    } else if (field.id === "message" && value.length < 10) {
      message = "Please enter at least 10 characters.";
    } else if (field.id === "privacy" && !field.checked) {
      message = "Please accept the privacy policy.";
    }
    return message;
  }

  // Keep the visual state and screen reader feedback in sync.
  function ValidateField(field) {
    const message = GetError(field);
    const invalid = message !== "";
    document.getElementById(field.id + "-error").textContent = message;
    field.classList.toggle("invalid", invalid);
    field.setAttribute("aria-invalid", String(invalid));
  }

  // Remove stale confirmation text and recheck fields previously flagged.
  contactForm.addEventListener("input", (event) => {
    confirmation.classList.remove("success");
    confirmation.textContent = "";
    if (event.target.classList.contains("invalid")) {
      ValidateField(event.target);
    }
  });

  // Show all errors together and move focus to the first field to correct.
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    requiredFields.forEach(ValidateField);
    const firstInvalid = contactForm.querySelector(".invalid");
    if (firstInvalid) {
      confirmation.classList.remove("success");
      confirmation.textContent = "";
      firstInvalid.focus();
    } else {
      confirmation.textContent = "Thank you! Your demo form is valid. No data was sent.";
      confirmation.classList.add("success");
      contactForm.reset();
    }
  });

  // Leave native checks enabled until the custom handlers are installed.
  contactForm.noValidate = true;
}



// 7. FAQ accordion (FAQ page)
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const item = question.parentElement;
    item.classList.toggle("open");
    question.setAttribute("aria-expanded", item.classList.contains("open"));
  });
});


// 8. Blog: load posts from data/blog-posts.json and filter them by tag (Blog page)
const blogList = document.getElementById("blog-list");

if (blogList) {
  let posts = [];

  function renderPosts(tag) {
    const visible = tag === "All" ? posts : posts.filter((post) => post.tag === tag);
    blogList.innerHTML = visible.map((post) => `
      <article class="card">
        <span class="tag">${post.tag}</span>
        <h3>${post.title}</h3>
        <p class="post-meta">${post.date} · by ${post.author}</p>
        <p>${post.summary}</p>
        <details>
          <summary>Read more</summary>
          <p>${post.body}</p>
        </details>
      </article>`).join("");
  }

  fetch("../data/blog-posts.json")
    .then((response) => response.json())
    .then((data) => {
      posts = data;
      renderPosts("All");
    })
    .catch(() => {
      blogList.innerHTML = '<p class="data-error">The posts could not be loaded. Open the site with Live Server or GitHub Pages.</p>';
    });

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((other) => other.classList.remove("active"));
      button.classList.add("active");
      renderPosts(button.dataset.filter);
    });
  });
}

// 9. Partners: build the partner cards from data/partners.json (Partners page)
const partnerList = document.getElementById("partner-list");

if (partnerList) {
  const partnerCount = document.getElementById("partner-count");
  fetch("../data/partners.json")
    .then((response) => response.json())
    .then((partners) => {
      partnerCount.textContent = `${partners.length} real companies that cover every layer of our product: sensors, irrigation, network and cloud.`;
      partnerList.innerHTML = partners.map((partner) => `
        <div class="card partner-card">
          <span class="tag">${partner.area}</span>
          <h3>${partner.icon} ${partner.name}</h3>
          <p>${partner.description}</p>
          <a href="${partner.url}" target="_blank" rel="noopener">Visit website ↗</a>
        </div>`).join("");
    })
    .catch(() => {
      partnerCount.textContent = "";
      partnerList.innerHTML = '<p class="data-error">The partners could not be loaded. Open the site with Live Server or GitHub Pages.</p>';
    });
}

