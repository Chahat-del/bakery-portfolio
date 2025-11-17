import React from "react";

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2 className="section-title">Gallery</h2>
        <p className="section-subtitle">
          A glimpse of our freshly baked creations.
        </p>

        <div className="gallery-grid">
          <div className="gallery-item">
            <img src="/g1.jpg" alt="Cake" />
          </div>
          <div className="gallery-item">
            <img src="/g2.jpg" alt="Cupcakes" />
          </div>
          <div className="gallery-item">
            <img src="/g3.jpg" alt="Pastries" />
          </div>
          <div className="gallery-item">
            <img src="/g4.jpg" alt="Bread" />
          </div>
        </div>
      </div>
    </section>
  );
}
