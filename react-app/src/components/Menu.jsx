import React, { useState } from "react";

const menuItems = [
  {
    name: "Classic Chocolate Cake",
    price: "₹650",
    category: "cakes",
    description: "Rich, moist chocolate sponge with silky ganache.",
    tag: "Best Seller",
  },
  {
    name: "Vanilla Cupcakes (6 pcs)",
    price: "₹280",
    category: "pastries",
    description: "Light vanilla cupcakes with buttercream frosting.",
    tag: "Party Pack",
  },
  {
    name: "Red Velvet Cake",
    price: "₹720",
    category: "cakes",
    description: "Red velvet sponge with cream cheese frosting.",
    tag: "Premium",
  },
  {
    name: "Garlic Herb Bread",
    price: "₹120",
    category: "breads",
    description: "Soft pull-apart bread with garlic butter and herbs.",
    tag: "Fresh Daily",
  },
  {
    name: "Croissants (4 pcs)",
    price: "₹220",
    category: "pastries",
    description: "Flaky, buttery croissants baked every morning.",
    tag: "New",
  },
];

export default function Menu() {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === filter);

  return (
    <section className="menu" id="menu">
      <div className="container">
        <h2 className="section-title">Our Signature Menu</h2>
        <p className="section-subtitle">
          A little something sweet for everyone.
        </p>

        <div className="menu-filters">
          {["all", "cakes", "pastries", "breads"].map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat[0].toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filtered.map((item, idx) => (
            <div className="menu-card" key={idx}>
              <div className="menu-card-header">
                <div>
                  <div className="menu-card-title">{item.name}</div>
                  <div className="menu-card-tag">{item.tag}</div>
                </div>
                <div className="menu-card-price">{item.price}</div>
              </div>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
