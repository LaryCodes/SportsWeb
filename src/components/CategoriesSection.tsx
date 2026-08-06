"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, BRANCHES, WHATSAPP_MESSAGE } from "@/lib/config";
import { formatWhatsAppUrl } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function CategoriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cat-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );
      gsap.fromTo(
        ".cat-card",
        { opacity: 0, scale: 0.8, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "back.out(1.5)",
          scrollTrigger: { trigger: ".cat-grid", start: "top 85%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const waUrl = formatWhatsAppUrl(BRANCHES[0].whatsapp, WHATSAPP_MESSAGE);

  return (
    <section ref={sectionRef} id="categories" className="section-pad bg-[#0A0A0A]">
      <div className="container-max">
        {/* Header */}
        <div className="cat-header opacity-0 text-center mb-12">
          <div className="section-label justify-center mb-4">Our Products</div>
          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white mb-4">
            WHAT WE <span className="text-[#D62828]">CARRY</span>
          </h2>
          <p className="text-[#AAAAAA] max-w-xl mx-auto">
            From the pitch to the streets — we carry everything a true sports
            enthusiast needs.
          </p>
        </div>

        {/* Grid */}
        <div className="cat-grid grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {CATEGORIES.map((cat, i) => (
            <SpotlightCard
              key={cat.id}
              className={`cat-card opacity-0 card-dark cursor-pointer rounded-2xl ${
                i === 0 ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                id={`category-${cat.id}`}
                className="group relative block h-full"
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-30 group-hover:opacity-60 transition-opacity duration-300`}
                />

                {/* Pattern */}
                <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id={`p${cat.id}`} x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                        <circle cx="15" cy="15" r="0.8" fill="white" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#p${cat.id})`} />
                  </svg>
                </div>

                {/* Content */}
                <div className="relative z-10 p-6 flex flex-col h-full min-h-[160px] md:min-h-[200px]">
                  {/* Icon */}
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300 origin-left">
                    {cat.emoji}
                  </div>

                  {/* Name */}
                  <div className="font-heading text-2xl md:text-3xl text-white mb-1">
                    {cat.name.toUpperCase()}
                  </div>

                  {/* Description */}
                  <p className="text-[#AAAAAA] text-sm leading-relaxed flex-1">
                    {cat.description}
                  </p>

                  {/* Arrow */}
                  <div className="mt-4 flex items-center gap-1 text-[#D62828] text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Inquire on WhatsApp
                    <ArrowRight size={12} />
                  </div>
                </div>

                {/* Hover border */}
                <div className="absolute inset-0 border border-[#D62828]/0 group-hover:border-[#D62828]/40 rounded-2xl transition-all duration-300" />
              </a>
            </SpotlightCard>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 mb-16">
          <MagneticButton>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="categories-whatsapp-btn"
              className="btn-primary"
            >
              Ask About Any Product
              <ArrowRight size={16} />
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
