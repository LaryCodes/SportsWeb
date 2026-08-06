"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AI_FEATURES } from "@/lib/config";
import { Sparkles, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function AiUpgradeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ai-header",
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
        ".ai-card",
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: ".ai-grid", start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ai-upgrade"
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050505 0%, #0A0A0A 100%)" }}
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Large glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#D62828]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/3 rounded-full blur-3xl" />
        {/* Grid */}
        <div className="absolute inset-0 grid-bg opacity-20" />
      </div>

      <div className="relative z-10 container-max">
        {/* Header */}
        <div className="ai-header opacity-0 text-center mb-16">
          {/* Glow badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-full mb-6">
            <Sparkles size={12} />
            Future Technology
            <Sparkles size={12} />
          </div>

          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white mb-4 leading-none">
            THE FUTURE IS
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              AI-POWERED
            </span>
          </h2>
          <p className="text-[#AAAAAA] max-w-2xl mx-auto text-base">
            We&apos;re investing in next-generation AI tools to take C Ronaldo Sports
            to the next level. Here&apos;s what&apos;s coming for our customers.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="ai-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {AI_FEATURES.map((feature, i) => (
            <div
              key={feature.title}
              className="ai-card opacity-0 group relative rounded-xl border border-white/5 overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #111 0%, #0d0d0d 100%)",
              }}
            >
              {/* Animated top border */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${
                    i % 3 === 0 ? "#D62828" : i % 3 === 1 ? "#7c3aed" : "#1d4ed8"
                  }, transparent)`,
                }}
              />

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at center, ${
                    i % 3 === 0 ? "#D62828" : i % 3 === 1 ? "#7c3aed" : "#1d4ed8"
                  }08 0%, transparent 70%)`,
                }}
              />

              <div className="relative z-10 p-6">
                {/* Icon */}
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 origin-left">
                  {feature.icon}
                </div>

                {/* Status badge */}
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-yellow-400 bg-yellow-400/10 px-2.5 py-1 rounded-full mb-3">
                  <Zap size={8} />
                  {feature.status}
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl text-white mb-2">
                  {feature.title.toUpperCase()}
                </h3>

                {/* Description */}
                <p className="text-[#AAAAAA] text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom teaser */}
        <div className="mt-14 text-center">
          <div className="inline-block bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-2xl p-8 max-w-2xl">
            <div className="text-4xl mb-3">🚀</div>
            <h3 className="font-heading text-3xl text-white mb-3">
              BUILDING THE FUTURE OF SPORTS RETAIL
            </h3>
            <p className="text-[#AAAAAA] text-sm leading-relaxed">
              C Ronaldo Sports is committed to integrating cutting-edge technology
              to serve our customers better. Stay tuned for these exciting upgrades.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
