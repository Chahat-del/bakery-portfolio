import React from "react";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-content">
        <div className="about-image">
          {/* Later you can add about.jpg in public */}
          <img src="/about.jpg" alt="Bakery chef" />
        </div>

        <div className="about-text">
          <h2>About Sweet Crumbs Bakery</h2>
          <p>
            Sweet Crumbs is a family-owned bakery located in the heart of the
            city. Our mission is simple – to serve fresh, delicious, and
            beautiful baked goods that make every moment special.
          </p>
          <p>
            From everyday bread to custom birthday cakes, everything is baked in
            small batches with lots of care (and a little extra butter 🧈).
          </p>

          <div className="about-highlights">
            <div className="highlight-card">
              <h3>Fresh Ingredients</h3>
              <p>We bake daily using premium flour, butter and chocolate.</p>
            </div>
            <div className="highlight-card">
              <h3>Custom Cakes</h3>
              <p>We design cakes for birthdays, weddings and celebrations.</p>
            </div>
            <div className="highlight-card">
              <h3>Family Recipe</h3>
              <p>Our recipes have been passed down for generations.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
