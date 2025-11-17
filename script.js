// ---------- MOBILE NAV TOGGLE ----------
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Close nav when clicking a link (mobile)
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// ---------- DYNAMIC MENU DATA + FILTER ----------
const menuItems = [
  {
    name: "Classic Chocolate Cake",
    price: "₹650",
    category: "cakes",
    description: "Rich, moist chocolate sponge with dark chocolate ganache.",
    tag: "Best Seller",
  },
  {
    name: "Red Velvet Cake",
    price: "₹720",
    category: "cakes",
    description: "Soft red velvet layers with cream cheese frosting.",
    tag: "New",
  },
  {
    name: "Vanilla Cupcakes (6 pcs)",
    price: "₹280",
    category: "pastries",
    description: "Light vanilla cupcakes topped with buttercream swirls.",
    tag: "Party Pack",
  },
  {
    name: "Chocolate Éclairs (4 pcs)",
    price: "₹240",
    category: "pastries",
    description: "Choux pastry filled with vanilla cream and chocolate glaze.",
    tag: "Limited",
  },
  {
    name: "Garlic Herb Bread",
    price: "₹120",
    category: "breads",
    description: "Soft pull-apart bread with garlic, herbs and butter.",
    tag: "Hot",
  },
  {
    name: "Multigrain Loaf",
    price: "₹140",
    category: "breads",
    description: "Healthy, dense loaf packed with grains and seeds.",
    tag: "Healthy",
  },
];

const menuGrid = document.getElementById("menuGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderMenuItems(filterCategory = "all") {
  menuGrid.innerHTML = "";

  const filteredItems =
    filterCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === filterCategory);

  filteredItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "menu-card";

    card.innerHTML = `
      <div class="menu-card-header">
        <div>
          <div class="menu-card-title">${item.name}</div>
          <div class="menu-card-tag">${item.tag}</div>
        </div>
        <div class="menu-card-price">${item.price}</div>
      </div>
      <p>${item.description}</p>
    `;

    menuGrid.appendChild(card);
  });
}

// Initial render
renderMenuItems();

// Filter button click
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");
    renderMenuItems(category);
  });
});

// ---------- CONTACT FORM (FRONTEND ONLY FOR NOW) ----------
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Simple validation message
  formStatus.textContent = "Thank you! Your message has been received.";
  formStatus.style.color = "#16a34a";

  // Reset form
  contactForm.reset();

  // For later (Week 10): send this data to backend + database
  // Example:
  // fetch('/api/contact', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(formData)
  // })
});

// ---------- FOOTER YEAR ----------
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();
