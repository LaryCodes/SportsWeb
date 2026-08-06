"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FACEBOOK_URL } from "@/lib/config";
import { ExternalLink, Play, Users, Film, ThumbsUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const REEL_STATS = [
  { icon: <Play size={14} />, value: "13K", label: "Top Reel Views" },
  { icon: <Film size={14} />, value: "838+", label: "Posts" },
  { icon: <Users size={14} />, value: "51K+", label: "Followers" },
  { icon: <ThumbsUp size={14} />, value: "Daily", label: "New Content" },
];

export default function SocialMediaSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".social-header",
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
        ".social-card",
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: ".social-grid", start: "top 80%" },
        }
      );
      gsap.fromTo(
        ".social-stat",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: { trigger: ".social-stats-bar", start: "top 85%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="social"
      className="section-pad bg-[#050505] relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#050505] to-[#0A0A0A]" />

      <div className="relative z-10 container-max">
        {/* Header */}
        <div className="social-header opacity-0 text-center mb-12">
          <div className="section-label justify-center mb-4">Social Media</div>
          <h2 className="font-heading text-5xl md:text-6xl text-white mb-4">
            FOLLOW OUR <span className="text-[#D62828]">JOURNEY</span>
          </h2>
          <p className="text-[#AAAAAA] max-w-xl mx-auto">
            51,000+ people already follow us on Facebook. Join our community for
            daily product updates, offers, and more.
          </p>
        </div>

        {/* Facebook Page Preview */}
        <div className="social-grid max-w-4xl mx-auto mb-10">
          {/* Main Facebook page card */}
          <div className="social-card opacity-0 bg-[#111] border border-white/10 rounded-2xl overflow-hidden">
            {/* Page screenshot */}
            <div className="relative">
              <Image
                src="/facebook page.jpeg"
                alt="C Ronaldo Sports Facebook Page"
                width={800}
                height={600}
                className="w-full object-cover max-h-[400px] object-top"
                loading="lazy"
              />
              {/* Overlay gradient at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#111] to-transparent" />

              {/* Facebook badge */}
              <div className="absolute top-4 right-4 bg-[#1877F2] text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="font-heading text-2xl text-white">C RONALDO SPORTS</div>
                <div className="text-[#AAAAAA] text-sm">51K Followers · 838+ Posts · Shopping & Retail</div>
              </div>
              <div className="flex gap-3">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="social-follow-btn"
                  className="btn-primary !py-2.5 !px-5 !text-xs gap-2"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Follow Us
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="social-reels-btn"
                  className="btn-outline !py-2.5 !px-5 !text-xs"
                >
                  View Reels
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="social-stats-bar grid grid-cols-2 md:grid-cols-4 gap-4">
          {REEL_STATS.map((s) => (
            <div
              key={s.label}
              className="social-stat opacity-0 bg-[#111] border border-white/5 rounded-xl p-4 flex items-center gap-3"
            >
              <div className="w-9 h-9 bg-[#D62828]/15 rounded-lg flex items-center justify-center text-[#D62828]">
                {s.icon}
              </div>
              <div>
                <div className="font-heading text-xl text-white">{s.value}</div>
                <div className="text-[10px] text-[#AAAAAA] uppercase tracking-wider">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Visit Facebook CTA */}
        <div className="text-center mt-10">
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="social-visit-facebook-btn"
            className="btn-outline gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Visit Facebook Page
          </a>
        </div>
      </div>
    </section>
  );
}
