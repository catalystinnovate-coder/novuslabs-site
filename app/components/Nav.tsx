"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface NavProps {
  /** When true, renders with a light background (for white/light hero pages) */
  light?: boolean;
  /** If provided, shows a back link at the start of the nav */
  backHref?: string;
  backLabel?: string;
}

export default function Nav({ light = false, backHref, backLabel = "← Back to Novus Labs" }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // On the home page, scroll to section; on other pages, navigate to /#section
  const productsHref = light ? "/#products" : "#products";
  const aboutHref = light ? "/#about" : "#about";

  const handleScrollOrNav = (href: string) => (e: React.MouseEvent) => {
    if (!light && href.startsWith("#")) {
      e.preventDefault();
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  const handleWaitlist = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const darkBg = "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5";
  const lightBg = "bg-white/95 backdrop-blur-md border-b border-black/5 shadow-sm";
  const transparentDark = "bg-transparent";
  const transparentLight = "bg-transparent";

  const scrolledClass = light
    ? scrolled ? lightBg : transparentLight
    : scrolled ? darkBg : transparentDark;

  const textMuted = light ? "text-zinc-500 hover:text-zinc-900" : "text-white/60 hover:text-white";
  const logoText = light ? "text-zinc-900" : "text-white";
  const hamburgerLine = light ? "bg-zinc-900" : "bg-white";
  const mobileMenuBg = light ? "bg-white border-b border-black/5" : "bg-[#0a0a0a] border-b border-white/5";
  const mobileLinkText = light ? "text-zinc-600 hover:text-zinc-900" : "text-white/70 hover:text-white";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolledClass}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo + optional back link */}
        <div className="flex items-center gap-4">
          {backHref && (
            <Link
              href={backHref}
              className={`hidden sm:inline-flex items-center text-xs font-medium transition-colors ${
                light ? "text-zinc-400 hover:text-zinc-700" : "text-white/40 hover:text-white/70"
              }`}
            >
              {backLabel}
            </Link>
          )}
          <Link href="/" className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-md bg-brand flex items-center justify-center">
              <span className="text-white font-black text-sm leading-none">N</span>
            </span>
            <span className={`font-bold text-lg tracking-tight ${logoText}`}>
              Novus Labs
            </span>
          </Link>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href={productsHref}
            onClick={handleScrollOrNav(productsHref)}
            className={`text-sm font-medium transition-colors ${textMuted}`}
          >
            Products
          </a>
          <a
            href={aboutHref}
            onClick={handleScrollOrNav(aboutHref)}
            className={`text-sm font-medium transition-colors ${textMuted}`}
          >
            About
          </a>
          <a
            href="mailto:support@novuslabs.co"
            className={`text-sm font-medium transition-colors ${textMuted}`}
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
            <span className={`block h-0.5 w-5 transition-transform duration-200 ${hamburgerLine} ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 w-5 transition-opacity duration-200 ${hamburgerLine} ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 transition-transform duration-200 ${hamburgerLine} ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileMenuBg} ${menuOpen ? "max-h-72" : "max-h-0"}`}>
        <nav className="px-6 py-4 flex flex-col gap-4">
          {backHref && (
            <Link href={backHref} className={`text-xs font-medium transition-colors ${mobileLinkText}`}>
              {backLabel}
            </Link>
          )}
          <a
            href={productsHref}
            onClick={handleScrollOrNav(productsHref)}
            className={`text-sm font-medium transition-colors text-left ${mobileLinkText}`}
          >
            Products
          </a>
          <a
            href={aboutHref}
            onClick={handleScrollOrNav(aboutHref)}
            className={`text-sm font-medium transition-colors text-left ${mobileLinkText}`}
          >
            About
          </a>
          <a
            href="mailto:support@novuslabs.co"
            className={`text-sm font-medium transition-colors ${mobileLinkText}`}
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
