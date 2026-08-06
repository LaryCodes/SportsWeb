"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WHY_US } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".why-header",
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
        ".why-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: ".why-grid", start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="section-pad bg-[#0A0A0A] relative"
    >
      {/* Decorative accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D62828]/30 to-transparent" />

      <div className="container-max">
        {/* Header */}
        <div className="why-header opacity-0 text-center mb-12">
          <div className="section-label justify-center mb-4">Why Us</div>
          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white mb-4">
            WHY CHOOSE <span className="text-[#D62828]">US</span>
          </h2>
          <p className="text-[#AAAAAA] max-w-xl mx-auto">
            We&apos;re not just a store — we&apos;re your sports partner.
          </p>
        </div>

        {/* Grid */}
        <div className="why-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {WHY_US.map((item, i) => (
            <div
              key={item.title}
              className={`why-card opacity-0 relative group overflow-hidden rounded-xl p-6 border border-white/5 bg-[#111] hover:border-[#D62828]/30 transition-all duration-300 hover:bg-[#111] hover:-translate-y-1 hover:shadow-2xl`}
            >
              {/* Number watermark */}
              <div className="absolute top-4 right-4 font-heading text-6xl text-white/[0.03] leading-none select-none">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Icon */}
              <div className="text-4xl mb-4">{item.icon}</div>

              {/* Title */}
              <h3 className="font-heading text-2xl text-white mb-2">
                {item.title.toUpperCase()}
              </h3>

              {/* Description */}
              <p className="text-[#AAAAAA] text-sm leading-relaxed">
                {item.description}
              </p>

              {/* Hover border glow */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D62828] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
