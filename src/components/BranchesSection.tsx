"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRANCHES, WHATSAPP_MESSAGE } from "@/lib/config";
import { formatWhatsAppUrl, formatPhoneUrl } from "@/lib/utils";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function BranchesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeBranchIdx, setActiveBranchIdx] = useState(0);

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
        ".branch-content-wrapper",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeBranch = BRANCHES[activeBranchIdx];
  const waUrl = formatWhatsAppUrl(activeBranch.whatsapp, WHATSAPP_MESSAGE);
  const telUrl = formatPhoneUrl(activeBranch.phoneRaw);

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

      <div className="relative z-10 container-max max-w-4xl">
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

        {/* Branch Selector & Details */}
        <div className="branch-content-wrapper opacity-0">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 md:gap-4 justify-center mb-8">
            {BRANCHES.map((branch, idx) => (
              <button
                key={branch.id}
                onClick={() => setActiveBranchIdx(idx)}
                className={`px-6 py-3 rounded-full font-heading text-xl transition-all duration-300 ${
                  activeBranchIdx === idx
                    ? "bg-[#D62828] text-white shadow-lg shadow-[#D62828]/30"
                    : "bg-[#111] text-[#AAAAAA] hover:bg-[#222] hover:text-white border border-white/10"
                }`}
              >
                {branch.name}
              </button>
            ))}
          </div>

          {/* Active Branch Card */}
          <div className="relative bg-[#111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <div className="h-1 bg-[#D62828]" />
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Details */}
                <div
                  key={`content-${activeBranch.id}`}
                  className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-[#D62828]/10 rounded-full flex items-center justify-center">
                      <MapPin size={24} className="text-[#D62828]" />
                    </div>
                    <div>
                      <div className="text-[10px] text-[#AAAAAA] uppercase tracking-widest mb-1">
                        Branch {String(activeBranchIdx + 1).padStart(2, "0")}
                      </div>
                      <h3 className="font-heading text-4xl text-white">
                        {activeBranch.name.toUpperCase()}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-6 mb-8">
                    <div className="flex gap-4">
                      <MapPin size={20} className="text-[#D62828] mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-sm text-[#AAAAAA] uppercase tracking-widest mb-1">Address</div>
                        <p className="text-white text-base leading-relaxed">{activeBranch.address}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Clock size={20} className="text-[#D62828] mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-sm text-[#AAAAAA] uppercase tracking-widest mb-1">Timings</div>
                        <p className="text-white text-base">{activeBranch.hours}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Phone size={20} className="text-[#D62828] mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-sm text-[#AAAAAA] uppercase tracking-widest mb-1">Phone</div>
                        <p className="text-white text-base">{activeBranch.phone}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href={telUrl}
                      id={`branch-call-${activeBranch.id}`}
                      className="btn-outline flex-1 justify-center gap-2"
                    >
                      <Phone size={18} />
                      Call Branch
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      id={`branch-whatsapp-${activeBranch.id}`}
                      className="btn-whatsapp flex-1 justify-center gap-2"
                    >
                      <MessageCircle size={18} />
                      WhatsApp
                    </a>
                  </div>
                </div>

                {/* Map placeholder or Image */}
                <div className="hidden md:block relative aspect-square bg-[#0A0A0A] rounded-xl border border-white/5 overflow-hidden">
                  <div className="absolute inset-0 bg-[url('/sports_store.jpg')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#D62828]/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-[#D62828] rounded-full flex items-center justify-center shadow-lg shadow-[#D62828]/50 animate-bounce">
                      <MapPin size={32} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
