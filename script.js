// ========== MOBILE NAV ==========
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ========== SERVICE FILTER + SEARCH ==========
const pills = document.querySelectorAll(".filter-pill");
const cards = document.querySelectorAll(".service-card");
const searchInput = document.getElementById("service-search");
const noResults = document.getElementById("no-results");

let activeFilter = "all";

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach((card) => {
    const category = card.dataset.category;
    const text = card.textContent.toLowerCase();
    const matchCategory = activeFilter === "all" || category === activeFilter;
    const matchText = !query || text.includes(query);
    const show = matchCategory && matchText;
    card.style.display = show ? "" : "none";
    if (show) visible++;
  });

  noResults.hidden = visible !== 0;
}

pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    pills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    activeFilter = pill.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

// Footer category jumps: set filter then scroll
document.querySelectorAll("[data-jump-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    const filter = link.dataset.jumpFilter;
    const pill = document.querySelector(`.filter-pill[data-filter="${filter}"]`);
    if (pill) pill.click();
  });
});

// ========== FAQ ACCORDION ==========
document.querySelectorAll(".faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-q");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      rotateChevron(other, false);
    });

    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      rotateChevron(item, true);
    }
  });
});

function rotateChevron(item, open) {
  const svg = item.querySelector(".faq-icon svg path");
  if (!svg) return;
  svg.setAttribute("d", open ? "M6 9l6 6 6-6" : "M9 6l6 6-6 6");
}

// Set initial chevron state for the open item
document.querySelectorAll(".faq-item").forEach((item) => {
  rotateChevron(item, item.classList.contains("open"));
});
