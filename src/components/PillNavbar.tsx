"use client";
import React, { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";

interface PillNavbarProps {
  onHireMeClick: () => void;
}

const navItems = [
  { label: "HOME", href: "#hero" },
  { label: "ABOUT", href: "#about" },
  { label: "Certificates", href: "#certificates" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

export default function PillNavbar({ onHireMeClick }: PillNavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("#hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);

      const sectionIds = navItems.map((item) => item.href.replace("#", ""));
      const scrollPos = window.scrollY + 160;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(`#${sectionIds[i]}`);
            return;
          }
        }
      }
      setActiveSection("#hero");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    setActiveSection(href);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="pill-navbar-wrapper" aria-label="Main Navigation">
      <nav className={`pill-navbar ${scrolled ? "scrolled" : ""}`}>
        {/* Brand Logo: LAILA style (accent on initial letters) */}
        <a
          href="#hero"
          className="pill-nav-logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#hero");
          }}
          title="Back to Top"
        >
          <span className="nav-logo-accent">EV</span>ELYN
        </a>

        {/* Desktop Nav Links */}
        <ul className="pill-nav-links" role="menubar">
          {navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.label} role="none">
                <a
                  href={item.href}
                  role="menuitem"
                  className={`pill-nav-item ${isActive ? "active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="active-underline" />}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Section: Theme Toggle & Hire Me Button */}
        <div className="pill-nav-right">
          <button
            type="button"
            className="pill-nav-theme-btn"
            onClick={toggleTheme}
            title={`Switch to ${theme === "dark" ? "Light Frost" : "Dark Glass"} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          <button
            type="button"
            className="pill-nav-hire-btn"
            onClick={onHireMeClick}
            id="navbar-hire-me-btn"
          >
            Hire Me
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="pill-nav-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="pill-mobile-drawer" role="menu">
          {navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`pill-mobile-item ${isActive ? "active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                <span>{item.label}</span>
                {isActive && <span className="mobile-active-dot" />}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}

