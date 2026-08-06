"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRANCHES, WHATSAPP_MESSAGE } from "@/lib/config";
import { formatWhatsAppUrl, formatPhoneUrl } from "@/lib/utils";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function BranchesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".branch-header",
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
        ".branch-card",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: ".branches-grid", start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="branches"
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0A0A0A 0%, #0f0505 50%, #0A0A0A 100%)" }}
    >
      {/* Top red strip */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#D62828]" />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="branchbg" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="#D62828" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#branchbg)" />
        </svg>
      </div>

      <div className="relative z-10 container-max">
        {/* Header */}
        <div className="branch-header opacity-0 text-center mb-12">
          <div className="section-label justify-center mb-4">Locations</div>
          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white mb-4">
            OUR <span className="text-[#D62828]">BRANCHES</span>
          </h2>
          <p className="text-[#AAAAAA] max-w-xl mx-auto">
            3 convenient locations across Karachi — visit us today.
          </p>
        </div>

        {/* Branches Grid */}
        <div className="branches-grid grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {BRANCHES.map((branch, i) => {
            const waUrl = formatWhatsAppUrl(branch.whatsapp, WHATSAPP_MESSAGE);
            const telUrl = formatPhoneUrl(branch.phoneRaw);

            return (
              <div
                key={branch.id}
                className="branch-card opacity-0 relative bg-[#111] border border-white/5 rounded-2xl overflow-hidden group hover:border-[#D62828]/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Top accent */}
                <div className="h-1 bg-[#D62828]" />

                {/* Content */}
                <div className="p-6">
                  {/* Branch number */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="font-heading text-5xl text-[#D62828]/20 leading-none mb-1">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <h3 className="font-heading text-2xl text-white">
                        {branch.name.toUpperCase()}
                      </h3>
                    </div>
                    <div className="w-10 h-10 bg-[#D62828]/10 rounded-full flex items-center justify-center">
                      <MapPin size={18} className="text-[#D62828]" />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex gap-2 mb-4">
                    <MapPin size={14} className="text-[#AAAAAA] mt-0.5 flex-shrink-0" />
                    <p className="text-[#AAAAAA] text-sm leading-relaxed">{branch.address}</p>
                  </div>

                  {/* Timings */}
                  <div className="flex items-center gap-2 mb-6">
                    <Clock size={14} className="text-[#AAAAAA]" />
                    <span className="text-[#AAAAAA] text-sm">{branch.hours}</span>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-2 mb-5 text-white font-medium">
                    <Phone size={14} className="text-[#D62828]" />
                    <span className="text-sm">{branch.phone}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <a
                      href={telUrl}
                      id={`branch-call-${branch.id}`}
                      className="btn-outline !py-2.5 !px-4 !text-xs flex-1 justify-center gap-1.5"
                    >
                      <Phone size={13} />
                      Call
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      id={`branch-whatsapp-${branch.id}`}
                      className="btn-whatsapp flex-1 justify-center"
                    >
                      <MessageCircle size={13} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Branches image */}
        <div className="relative rounded-2xl overflow-hidden border border-white/5">
          <div className="relative">
            <div
              className="w-full bg-[#111] flex items-center justify-center py-8 px-6"
              style={{ minHeight: "120px" }}
            >
              <div className="text-center">
                <div className="font-heading text-3xl md:text-4xl text-white mb-2">
                  ALL 3 BRANCHES CARRY FULL STOCK
                </div>
                <p className="text-[#AAAAAA] text-sm">
                  Every branch has the complete product range available for walk-in customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
