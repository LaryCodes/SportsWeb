"use client";

import Link from "next/link";
import { BRANCHES, FACEBOOK_URL, WHATSAPP_MESSAGE, BRAND } from "@/lib/config";
import { formatWhatsAppUrl } from "@/lib/utils";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Footer() {
  const waUrl = formatWhatsAppUrl(BRANCHES[0].whatsapp, WHATSAPP_MESSAGE);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/5 overflow-hidden">
      {/* Animated Trust Strip */}
      <div className="bg-[#111] py-3 border-b border-white/5 relative flex overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex shrink-0 items-center gap-12 px-6">
            {[
              "✓ 51K+ Followers",
              "✓ 3 Karachi Branches",
              "✓ Nationwide Delivery",
              "✓ Trusted Sports Retailer",
              "✓ 51K+ Followers",
              "✓ 3 Karachi Branches",
              "✓ Nationwide Delivery",
              "✓ Trusted Sports Retailer",
            ].map((text, i) => (
              <span key={i} className="text-[#AAAAAA] text-xs font-bold uppercase tracking-widest">
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-max px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 bg-[#D62828] rounded flex items-center justify-center font-heading text-white text-xl">
                CR
              </div>
              <div>
                <div className="font-heading text-white text-xl leading-none">C. RONALDO</div>
                <div className="text-[10px] text-[#AAAAAA] tracking-widest uppercase">Sports</div>
              </div>
            </div>
            <p className="text-[#AAAAAA] text-sm leading-relaxed mb-5">
              Karachi&apos;s premier sports retailer. Trusted by 51,000+ customers. Football shoes, jerseys, kits & more.
            </p>
            {/* Social links */}
            <div className="flex gap-4">
              <MagneticButton>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="footer-facebook-btn"
                  className="w-10 h-10 bg-[#1877F2]/20 hover:bg-[#1877F2]/40 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Visit Facebook"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="footer-whatsapp-btn"
                  className="w-10 h-10 bg-[#25D366]/20 hover:bg-[#25D366]/40 rounded-full flex items-center justify-center transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={18} className="text-[#25D366]" />
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg text-white mb-5 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "#hero" },
                { label: "About Us", href: "#about" },
                { label: "Products", href: "#categories" },
                { label: "Our Branches", href: "#branches" },
                { label: "Contact Us", href: "#cta" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#AAAAAA] hover:text-white text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#D62828] group-hover:w-3 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading text-lg text-white mb-5 uppercase tracking-wider">Products</h3>
            <ul className="space-y-3">
              {[
                "Football Shoes",
                "Jerseys",
                "Sports Kits",
                "Sports Wear",
                "Gloves",
                "Accessories",
              ].map((item) => (
                <li key={item}>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#AAAAAA] hover:text-white text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#D62828] group-hover:w-3 transition-all duration-200" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg text-white mb-5 uppercase tracking-wider">Contact</h3>
            <div className="space-y-4">
              {BRANCHES.map((b) => (
                <div key={b.id} className="group">
                  <div className="text-[#D62828] text-xs font-bold uppercase tracking-wider mb-1">
                    {b.name}
                  </div>
                  <div className="flex items-start gap-1.5 mb-1">
                    <MapPin size={12} className="text-[#AAAAAA] mt-0.5 flex-shrink-0" />
                    <p className="text-[#AAAAAA] text-xs leading-relaxed">{b.address}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone size={12} className="text-[#AAAAAA]" />
                    <a
                      href={`tel:${b.phoneRaw}`}
                      id={`footer-call-${b.id}`}
                      className="text-[#AAAAAA] hover:text-white text-xs transition-colors"
                    >
                      {b.phone}
                    </a>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <div className="flex items-center gap-2 text-[#AAAAAA] text-sm">
                  <Clock size={14} />
                  <span>Open Daily: 10 AM – 9 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider mx-5" />

      {/* Bottom bar */}
      <div className="container-max px-5 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[#AAAAAA] text-xs">
          © {currentYear} C Ronaldo Sports. All rights reserved. Karachi, Pakistan.
        </p>
        <p className="text-[#AAAAAA] text-xs">
          All Sports Variety Available · Delivery Across Pakistan
        </p>
      </div>
    </footer>
  );
}
