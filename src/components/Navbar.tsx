"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { BRANCHES, FACEBOOK_URL, WHATSAPP_MESSAGE } from "@/lib/config";
import { formatWhatsAppUrl } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#categories" },
  { label: "Branches", href: "#branches" },
  { label: "Contact", href: "#cta" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const waUrl = formatWhatsAppUrl(BRANCHES[0].whatsapp, WHATSAPP_MESSAGE);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-max px-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-2.5 group" id="navbar-logo">
          <div className="w-9 h-9 bg-[#D62828] rounded flex items-center justify-center font-heading text-white text-xl leading-none group-hover:bg-[#b01f1f] transition-colors">
            CR
          </div>
          <div>
            <div className="font-heading text-white text-xl leading-none">C. RONALDO</div>
            <div className="text-[10px] text-[#AAAAAA] tracking-widest uppercase leading-none mt-0.5">Sports</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#AAAAAA] hover:text-white text-sm font-medium transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D62828] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="navbar-facebook-btn"
            className="text-[#AAAAAA] hover:text-white text-sm transition-colors"
          >
            Follow Us
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="navbar-whatsapp-btn"
            className="btn-primary !py-2.5 !px-5 !text-xs"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
          id="navbar-mobile-menu-btn"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#0A0A0A]/98 border-t border-white/5 px-5 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-white font-medium text-lg"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="navbar-mobile-whatsapp"
              className="btn-whatsapp flex-1 justify-center"
            >
              WhatsApp Us
            </a>
            <a
              href={`tel:${BRANCHES[0].phoneRaw}`}
              id="navbar-mobile-call"
              className="btn-outline flex-1 justify-center"
            >
              <Phone size={14} />
              Call
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
