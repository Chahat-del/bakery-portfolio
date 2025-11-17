import React from "react";
import { useAuth } from "../AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  const handleToggle = () => {
    const links = document.querySelector(".nav-links");
    if (links) links.classList.toggle("show");
  };

  return (
    <header className="navbar">
      <div className="container nav-content">
        <div className="logo">
          Sweet<span>Crumbs</span>
        </div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
          <a href="#auth">Account</a>
        </nav>

        <div className="nav-right">
          {user ? (
            <>
              <span className="nav-user">
                Hi, {user.name ? user.name.split(" ")[0] : "Guest"}
              </span>
              <button className="btn secondary nav-btn" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <a href="#auth" className="btn secondary nav-btn">
              Login
            </a>
          )}
          <button className="nav-toggle" onClick={handleToggle}>
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
