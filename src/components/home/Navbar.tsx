"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="navbar container">
        <Link
          href="/"
          className="brand"
          aria-label="Cynbit home"
          // scroll={true}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">C</span>
          <span className="brand-name">cynbit<span>.</span></span>
        </Link>

        <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              // scroll={true}
              onClick={() => {
                 console.log("Navigating to:", item.href);
                setMenuOpen(false)
              }}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/contact"
            className="nav-mobile-cta"
            scroll={true}
            onClick={() => setMenuOpen(false)}
          >
            Let's talk <span>↗</span>
          </Link>
        </div>

        <Link href="/contact" scroll={true} className="nav-cta">
          Let's talk <span>↗</span>
        </Link>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "menu-toggle-open" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}