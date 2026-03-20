"use client";

import React from "react";
import { Sparkles, Star } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const ITEMS = [
  { label: "Web Development" },
  { label: "Bot WhatsApp" },
  { label: "Jasa Tugas" },
  { label: "PPOB" },
  { label: "Social Media Marketing" },
  { label: "Aplikasi Premium" },
];

// Separator icons alternate between Sparkles and Star
const SEPARATORS = [Sparkles, Star, Sparkles, Star, Sparkles, Star];

// ─── Types ────────────────────────────────────────────────────────────────────

interface MarqueeTrackProps {
  reverse?: boolean;
  speed?: number; // seconds per full cycle
}

// ─── Single Track ─────────────────────────────────────────────────────────────

function MarqueeTrack({ reverse = false, speed = 28 }: MarqueeTrackProps) {
  // Duplicate items 4× so the seamless loop never shows a gap
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div className="flex overflow-hidden select-none">
      <div
        className="flex shrink-0 gap-0"
        style={{
          animation: `marquee-scroll ${speed}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
          willChange: "transform",
        }}
      >
        {repeated.map((item, i) => {
          const SepIcon = SEPARATORS[i % SEPARATORS.length];
          return (
            <React.Fragment key={i}>
              {/* Separator icon */}
              <span className="flex items-center px-4 sm:px-6">
                <SepIcon
                  size={12}
                  strokeWidth={2.5}
                  style={{ color: "var(--color-gra-purple)" }}
                  aria-hidden="true"
                />
              </span>
              {/* Label */}
              <span className="flex items-center whitespace-nowrap text-sm sm:text-base font-semibold tracking-wide text-gray-800">
                {item.label}
              </span>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Marquee() {
  return (
    <>
      {/* Keyframe injected via <style> — works with Tailwind v4 & App Router */}
      <style>{`
        @keyframes marquee-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <section
        className="relative w-full bg-gray-50 border-y border-gray-100 overflow-hidden py-4 sm:py-5"
        aria-label="Layanan GRA TECH SOLUTION"
      >
        {/* Left + Right fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-gray-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-gray-50 to-transparent" />

        <MarqueeTrack speed={32} />
      </section>
    </>
  );
}