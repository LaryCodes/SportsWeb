"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRANCHES, WHATSAPP_MESSAGE } from "@/lib/config";
import { formatWhatsAppUrl } from "@/lib/utils";
import { MessageCircle, ShoppingBag, Star, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_PRODUCTS = [
  {
    id: "pro-cleats",
    name: "Pro Football Cleats",
    category: "Football Shoes",
    description: "Multi-ground professional cleats for maximum grip and speed",
    badge: "Best Seller",
    badgeColor: "#D62828",
    tags: ["Multi-Ground", "Sizes 36-47", "Multiple Colors"],
    icon: "👟",
    gradient: "from-red-950 to-black",
  },
  {
    id: "club-jersey",
    name: "Club Jerseys",
    category: "Jerseys",
    description: "Authentic club jerseys — all major European leagues available",
    badge: "Popular",
    badgeColor: "#1a56db",
    tags: ["All Clubs", "Home & Away", "Player Edition"],
    icon: "👕",
    gradient: "from-blue-950 to-black",
  },
  {
    id: "team-kit",
    name: "Full Team Kit",
    category: "Sports Kits",
    description: "Complete team kit packages — perfect for schools and clubs",
    badge: "Bulk Available",
    badgeColor: "#0d9488",
    tags: ["Custom Print", "Set of 11+", "Fast Delivery"],
    icon: "🎽",
    gradient: "from-teal-950 to-black",
  },
  {
    id: "gk-gloves",
    name: "Goalkeeper Gloves",
    category: "Gloves",
    description: "Professional goalkeeper gloves with superior grip technology",
    badge: "Pro Grade",
    badgeColor: "#7c3aed",
    tags: ["Latex Palm", "Roll Finger", "Flat Cut"],
    icon: "🧤",
    gradient: "from-purple-950 to-black",
  },
];

export default function FeaturedProductsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".prod-header",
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
        ".prod-card",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: ".prod-grid", start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const waUrl = formatWhatsAppUrl(BRANCHES[0].whatsapp, WHATSAPP_MESSAGE);

  return (
    <section
      ref={sectionRef}
      id="featured"
      className="section-pad bg-[#050505] relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 container-max">
        {/* Header */}
        <div className="prod-header opacity-0 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="section-label mb-4">Featured</div>
            <h2 className="font-heading text-5xl md:text-6xl text-white leading-none">
              TOP <span className="text-[#D62828]">PICKS</span>
            </h2>
          </div>
          <p className="text-[#AAAAAA] max-w-sm text-sm">
            Handpicked bestsellers. Contact us on WhatsApp to check availability
            and pricing.
          </p>
        </div>

        {/* Product Grid */}
        <div className="prod-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {FEATURED_PRODUCTS.map((prod) => (
            <a
              key={prod.id}
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              id={`product-${prod.id}`}
              className="prod-card opacity-0 group card-dark relative overflow-hidden block"
            >
              {/* Top gradient */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D62828] to-transparent`}
              />

              {/* Gradient BG */}
              <div
                className={`absolute inset-0 bg-gradient-to-b ${prod.gradient} opacity-40 group-hover:opacity-70 transition-opacity duration-300`}
              />

              <div className="relative z-10 p-6">
                {/* Badge */}
                <div className="flex justify-between items-start mb-6">
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{ background: `${prod.badgeColor}20`, color: prod.badgeColor }}
                  >
                    {prod.badge}
                  </span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>

                {/* Icon */}
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 origin-left">
                  {prod.icon}
                </div>

                {/* Category */}
                <div className="text-[10px] text-[#AAAAAA] uppercase tracking-widest mb-1">
                  {prod.category}
                </div>

                {/* Name */}
                <div className="font-heading text-2xl text-white mb-2">
                  {prod.name.toUpperCase()}
                </div>

                {/* Description */}
                <p className="text-[#AAAAAA] text-xs leading-relaxed mb-4">
                  {prod.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {prod.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] text-white/60 bg-white/5 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex items-center gap-2 text-[#D62828] text-xs font-bold group-hover:gap-3 transition-all duration-200">
                  <MessageCircle size={14} />
                  Inquire on WhatsApp
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom banner */}
        <div className="mt-16 mb-8 bg-[#D62828] rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Zap size={16} className="text-white" />
              <span className="text-white font-bold text-sm uppercase tracking-wider">All Pakistan Delivery</span>
            </div>
            <p className="text-white/80 text-sm">
              Can&apos;t visit our store? We deliver to your doorstep anywhere in Pakistan.
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="featured-delivery-btn"
            className="flex items-center gap-2 bg-white text-[#D62828] font-bold text-sm uppercase tracking-wider px-6 py-3 rounded-lg hover:bg-white/90 transition-colors whitespace-nowrap"
          >
            <ShoppingBag size={16} />
            Order Now
          </a>
        </div>
      </div>
    </section>
  );
}
