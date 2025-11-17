import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import ContactForm from "./components/ContactForm";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <ContactForm />
        <Dashboard />
      </main>
    </>
  );
}

