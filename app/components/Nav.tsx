"use client";

import { useState, useEffect } from "react";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleWaitlist = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleProducts = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="w-7 h-7 rounded-md bg-brand flex items-center justify-center">
            <span className="text-white font-black text-sm leading-none">N</span>
          </span>
          <span className="text-white font-bold text-lg tracking-tight">
            Novus Labs
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={handleProducts}
            className="text-white/60 hover:text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Products
          </button>
          <button
            onClick={handleAbout}
            className="text-white/60 hover:text-white text-sm font-medium transition-colors cursor-pointer"
          >
            About
          </button>
          <a
            href="mailto:support@novuslabs.co"
            className="text-white/60 hover:text-white text-sm font-medium transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleWaitlist}
            className="hidden md:inline-flex items-center gap-2 bg-brand hover:bg-brand-light text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors cursor-pointer"
          >
            Join Waitlist
          </button>

          <button
            className="md:hidden flex flex-col gap-1.5 p-1 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-5 bg-white transition-transform duration-200 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition-transform duration-200 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-[#0a0a0a] border-b border-white/5 ${
          menuOpen ? "max-h-64" : "max-h-0"
        }`}
      >
        <nav className="px-6 py-4 flex flex-col gap-4">
          <button
            onClick={handleProducts}
            className="text-white/70 hover:text-white text-sm font-medium transition-colors text-left cursor-pointer"
          >
            Products
          </button>
          <button
            onClick={handleAbout}
            className="text-white/70 hover:text-white text-sm font-medium transition-colors text-left cursor-pointer"
          >
            About
          </button>
          <a
            href="mailto:support@novuslabs.co"
            className="text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            Contact
          </a>
          <button
            onClick={handleWaitlist}
            className="bg-brand text-white text-sm font-semibold px-4 py-2.5 rounded-full text-center w-full cursor-pointer"
          >
            Join Waitlist
          </button>
        </nav>
      </div>
    </header>
  );
}
