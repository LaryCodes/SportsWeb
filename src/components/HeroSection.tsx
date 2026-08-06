"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ArrowRight, MessageCircle, ChevronDown } from "lucide-react";
import { BRANCHES, FACEBOOK_URL, WHATSAPP_MESSAGE, BRAND } from "@/lib/config";
import { formatWhatsAppUrl } from "@/lib/utils";
import MagneticButton from "./MagneticButton";

const MARQUEE_ITEMS = [
  "⚽ FOOTBALL SHOES",
  "🏆 NATIONWIDE DELIVERY",
  "👕 JERSEYS",
  "📍 3 KARACHI BRANCHES",
  "⭐ 51K+ FOLLOWERS",
  "🥅 GOALKEEPER GLOVES",
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const statsBarRef = useRef<HTMLDivElement>(null);

  const waUrl = formatWhatsAppUrl(BRANCHES[0].whatsapp, WHATSAPP_MESSAGE);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Background parallax setup
      gsap.set(bgRef.current, { scale: 1.1 });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 60, skewY: 3 },
          { opacity: 1, y: 0, skewY: 0, duration: 0.9 },
          "-=0.2"
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.4"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.3"
        )
        .fromTo(
          statsBarRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.2"
        );

      // Bg scale out (parallax entrance)
      gsap.to(bgRef.current, {
        scale: 1,
        duration: 2.5,
        ease: "power2.out",
      });

      // Scroll parallax
      const handleScroll = () => {
        if (!bgRef.current) return;
        const scroll = window.scrollY;
        gsap.set(bgRef.current, { y: scroll * 0.3 });
      };
      window.addEventListener("scroll", handleScroll, { passive: true });
      // Marquee animation
      if (marqueeRef.current) {
        const marqueeContent = marqueeRef.current.children[0] as HTMLElement;
        const clone = marqueeContent.cloneNode(true) as HTMLElement;
        marqueeRef.current.appendChild(clone);

        gsap.to(marqueeRef.current.children, {
          xPercent: -100,
          repeat: -1,
          duration: 30,
          ease: "linear",
        });
      }

      return () => window.removeEventListener("scroll", handleScroll);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 z-0">
        {/* Hero background image */}
        <Image
          src="/hero_bg.jpg"
          alt="Sports background"
          fill
          className="object-cover object-center opacity-40"
          priority
          sizes="100vw"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#0A0A0A]/80 to-[#1a0505]/60" />
        {/* Red glow */}
        <div className="absolute top-0 right-0 w-[60%] h-[70%] bg-[#D62828]/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[50%] bg-[#D62828]/5 blur-[80px] rounded-full" />
        {/* Grid pattern */}
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      {/* Right side brand card image */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 z-0 hidden lg:block">
        <div className="relative h-full w-full">
          <Image
            src="/card.jpeg"
            alt="C Ronaldo Sports Brand Card"
            fill
            className="object-cover object-center opacity-20"
            priority
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-max px-5 md:px-10 pt-28 pb-32 md:pb-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div ref={badgeRef} className="opacity-0 mb-6">
            <span className="inline-flex items-center gap-2 bg-[#D62828]/15 border border-[#D62828]/30 text-[#D62828] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D62828] animate-pulse" />
              Karachi&apos;s Premier Sports Store
            </span>
          </div>

          {/* Main Heading */}
          <div ref={headingRef} className="opacity-0 mb-10">
            <h1 className="font-heading text-[72px] md:text-[96px] lg:text-[120px] text-white leading-[0.9] tracking-tight">
              <span className="block">C. RONALDO</span>
              <span className="block text-gradient">SPORTS</span>
            </h1>
          </div>

          {/* Subtext */}
          <div ref={subRef} className="opacity-0 mb-10">
            <p className="text-[#AAAAAA] text-base md:text-lg max-w-lg leading-relaxed">
              {BRAND.slogan} — Football shoes, jerseys, kits & more.
              Available in 3 Karachi branches with delivery across Pakistan.
            </p>
          </div>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="opacity-0 flex flex-wrap gap-5 mb-16">
            <MagneticButton>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp-btn"
                className="btn-primary gap-2 text-sm md:text-base"
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#categories"
                id="hero-explore-btn"
                className="btn-outline gap-2 text-sm md:text-base"
              >
                Explore Products
                <ArrowRight size={18} />
              </a>
            </MagneticButton>
          </div>

          {/* Quick Stats Bar */}
          <div
            ref={statsBarRef}
            className="opacity-0 flex flex-wrap gap-x-8 gap-y-4"
          >
            {[
              { val: "51K+", label: "Followers" },
              { val: "3", label: "Branches" },
              { val: "15+", label: "Years" },
              { val: "All PK", label: "Delivery" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2.5">
                <div className="w-px h-8 bg-[#D62828]" />
                <div>
                  <div className="font-heading text-xl text-white">{s.val}</div>
                  <div className="text-[10px] text-[#AAAAAA] uppercase tracking-widest">
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] uppercase tracking-widest text-[#AAAAAA]">Scroll</span>
        <ChevronDown size={16} className="text-[#AAAAAA] animate-bounce" />
      </div>

      {/* Bottom gradient fade & Marquee */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none" />
        
        {/* Infinite Marquee */}
        <div className="relative bg-[#D62828] py-3 overflow-hidden border-t border-y-[#ff3333]/30">
          <div ref={marqueeRef} className="flex whitespace-nowrap">
            <div className="flex shrink-0 items-center gap-10 px-5">
              {MARQUEE_ITEMS.map((item, idx) => (
                <span key={idx} className="font-heading text-xl text-white tracking-widest uppercase">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
