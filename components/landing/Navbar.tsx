"use client";

import { useLandingStore } from "@/store/useLandingstore";
import { useEffect } from "react";

const NAV_LINKS = [
  { label: "Tools", href: "#tools" },
  { label: "Use Cases", href: "#usecases" },
  { label: "Why netwerk", href: "#why" },
];

export default function Navbar() {
  const { scrolled, setScrolled, menuOpen, toggleMenu, setMenuOpen } =
    useLandingStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [setScrolled]);

  function handleNavClick(href: string) {
    setMenuOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      style={{
        backdropFilter: scrolled ? "blur(16px)" : "none",
        backgroundColor: scrolled ? "rgba(250,249,247,0.85)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "1px solid transparent",
        boxShadow: scrolled ? "0 1px 24px rgba(0,0,0,0.04)" : "none",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNavClick("#hero"); }}
          className="flex items-center gap-2.5 no-underline"
        >
         
          <span
            className="text-stone-900 font-semibold tracking-wider"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            netwerk
          </span>
        </a>

        {/* Desktop links */}
        <div
          className="hidden md:flex items-center gap-8"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="text-[13px] text-stone-500 hover:text-stone-900 transition-colors duration-150 no-underline"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-px bg-stone-700 transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-px bg-stone-700 transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-px bg-stone-700 transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0"}`}
        style={{
          backgroundColor: "rgba(250,249,247,0.97)",
          backdropFilter: "blur(16px)",
          borderTop: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="text-sm text-stone-600 hover:text-stone-900 transition-colors no-underline"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}