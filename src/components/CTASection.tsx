"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRANCHES, FACEBOOK_URL, WHATSAPP_MESSAGE } from "@/lib/config";
import { formatWhatsAppUrl } from "@/lib/utils";
import { MessageCircle, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 50, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
      gsap.fromTo(
        ".cta-btn",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: contentRef.current, start: "top 80%" },
          delay: 0.3,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const waUrl = formatWhatsAppUrl(BRANCHES[0].whatsapp, WHATSAPP_MESSAGE);

  return (
    <section ref={sectionRef} id="cta" className="section-pad relative overflow-hidden bg-[#0A0A0A]">
      {/* Background */}
      <div className="absolute inset-0 bg-[#D62828]" />
      <div className="absolute inset-0">
        {/* Animated circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-black/20 rounded-full" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-black/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-black/10 rounded-full" />
        {/* Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="ctapattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 50" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ctapattern)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 container-max">
        <div ref={contentRef} className="opacity-0 text-center max-w-3xl mx-auto">
          {/* Label */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Ready to Shop?
          </div>

          {/* Heading */}
          <h2 className="font-heading text-6xl md:text-7xl lg:text-8xl text-white leading-none mb-6">
            GEAR UP
            <br />
            TODAY
          </h2>

          {/* Sub */}
          <p className="text-white/80 text-base md:text-lg max-w-lg mx-auto mb-10 leading-relaxed">
            Visit any of our 3 Karachi branches or contact us on WhatsApp for
            instant assistance and nationwide delivery.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-whatsapp-btn"
              className="cta-btn opacity-0 inline-flex items-center justify-center gap-2 bg-white text-[#D62828] font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-lg hover:bg-white/90 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-facebook-btn"
              className="cta-btn opacity-0 inline-flex items-center justify-center gap-2 bg-transparent text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-lg border-2 border-white hover:bg-white/10 transition-all duration-200 hover:-translate-y-1"
            >
              Follow on Facebook
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Branch quick links */}
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {BRANCHES.map((b) => (
              <a
                key={b.id}
                href={`tel:${b.phoneRaw}`}
                id={`cta-call-${b.id}`}
                className="text-white/70 hover:text-white text-sm transition-colors font-medium"
              >
                📍 {b.name.replace(" Branch", "")} · {b.phone}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
