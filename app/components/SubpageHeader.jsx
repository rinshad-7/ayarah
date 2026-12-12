"use client";

import Image from "next/image";
import { useState } from "react";

export default function SubpageHeader({ activePage = "" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header subpage-header">
      <a className="brand" href="/" aria-label="Ayarah Travel home">
        <Image
          src="/ayarah-logo.png"
          alt="Ayarah Travel Solutions"
          width={3000}
          height={700}
          priority
          className="brand-logo"
        />
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="/" className={activePage === "home" ? "nav-active" : ""}>Home</a>
        <a href="/destinations" className={activePage === "destinations" ? "nav-active" : ""}>
          Destinations
        </a>
        <a href="/our-packages" className={activePage === "packages" ? "nav-active" : ""}>
          Our packages
        </a>
        <a href="/about-us" className={activePage === "about" ? "nav-active" : ""}>
          About us
        </a>
        <a href="/contact-us" className={activePage === "contact" ? "nav-active" : ""}>
          Contact us
        </a>
      </nav>
      <a className="header-cta" href="/#plan">
        Plan a trip
        <span aria-hidden="true">→</span>
      </a>
      <button
        type="button"
        className="mobile-menu"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="subpage-mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <nav
        className={`mobile-navigation${menuOpen ? " is-open" : ""}`}
        id="subpage-mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="/destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
        <a href="/about-us" onClick={() => setMenuOpen(false)}>About us</a>
        <a href="/contact-us" onClick={() => setMenuOpen(false)}>Contact us</a>
        <a href="/our-packages" onClick={() => setMenuOpen(false)}>Our packages</a>
      </nav>
    </header>
  );
}
