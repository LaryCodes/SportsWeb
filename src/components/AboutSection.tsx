"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRANCHES, WHATSAPP_MESSAGE } from "@/lib/config";
import { formatWhatsAppUrl } from "@/lib/utils";
import { CheckCircle, Award, Users, Shield } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  { icon: <Award size={20} />, text: "Premium Quality Products" },
  { icon: <Shield size={20} />, text: "Authentic Brands Only" },
  { icon: <Users size={20} />, text: "51,000+ Happy Customers" },
  { icon: <CheckCircle size={20} />, text: "15+ Years of Excellence" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-left",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
      gsap.fromTo(
        ".about-right",
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
      gsap.fromTo(
        ".about-pillar",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-pillars", start: "top 85%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const waUrl = formatWhatsAppUrl(BRANCHES[0].whatsapp, WHATSAPP_MESSAGE);

  return (
    <section ref={sectionRef} id="about" className="section-pad bg-[#0A0A0A]">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Image */}
          <div className="about-left opacity-0 relative">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="/sports_store.jpg"
                alt="C Ronaldo Sports Store Interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
              {/* Bottom badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#D62828] text-white font-heading text-2xl px-5 py-3 rounded text-center">
                ALL SPORTS VARIETY AVAILABLE
              </div>
            </div>

            {/* Floating cards */}
            <div className="absolute -top-4 -right-4 bg-[#111] border border-white/10 rounded-lg p-4 hidden md:block">
              <div className="font-heading text-4xl text-[#D62828]">15+</div>
              <div className="text-xs text-[#AAAAAA] uppercase tracking-wider">Years Serving Karachi</div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-[#D62828] rounded-lg p-4 hidden md:block">
              <div className="font-heading text-3xl text-white">51K+</div>
              <div className="text-xs text-white/80 uppercase tracking-wider">Facebook Community</div>
            </div>
          </div>

          {/* Right — Content */}
          <div className="about-right opacity-0">
            <div className="section-label mb-5">About Us</div>
            <h2 className="font-heading text-5xl md:text-6xl text-white leading-none mb-6">
              KARACHI&apos;S MOST
              <br />
              <span className="text-[#D62828]">TRUSTED</span>
              <br />
              SPORTS STORE
            </h2>
            <p className="text-[#AAAAAA] leading-relaxed mb-4">
              C Ronaldo Sports has been serving Karachi&apos;s sports community for over
              15 years. What started as a single shop in Lighthouse has grown into
              three premium branches across the city.
            </p>
            <p className="text-[#AAAAAA] leading-relaxed mb-8">
              We carry an extensive range of football shoes, jerseys, sports kits,
              sportswear, gloves, and accessories — all sourced from top international
              brands. With delivery available across Pakistan and a community of 51,000+
              followers, we&apos;re more than just a shop — we&apos;re a sports hub.
            </p>

            {/* Pillars */}
            <div className="about-pillars grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-12">
              {PILLARS.map((p) => (
                <div
                  key={p.text}
                  className="about-pillar opacity-0 flex items-center gap-3 bg-[#111] border border-white/5 rounded-lg px-4 py-3"
                >
                  <span className="text-[#D62828]">{p.icon}</span>
                  <span className="text-sm text-white font-medium">{p.text}</span>
                </div>
              ))}
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="about-whatsapp-btn"
              className="btn-primary"
            >
              Chat With Us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
