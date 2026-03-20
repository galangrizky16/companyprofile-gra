"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

// ─── Easing constants (typed as const to satisfy Framer Motion strict types) ──
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

// ─── Data ─────────────────────────────────────────────────────────────────────

const SERVICES = [
  "Web Development",
  "Bot WhatsApp",
  "Jasa Tugas",
  "PPOB",
  "SMM",
  "Aplikasi Premium",
];

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE_OUT_EXPO, delay },
  },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" as const, delay },
  },
});

const tagContainer: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.07, delayChildren: 0.9 } },
};

const tagItem: Variants = {
  initial: { opacity: 0, scale: 0.85, y: 10 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_OUT_EXPO },
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex items-end overflow-hidden"
      aria-label="Hero Section"
    >
      {/* ── Background Image with Parallax ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <Image
          src="/hero/1.png"
          alt="GRA TECH SOLUTION background"
          fill
          className="object-cover object-center scale-105"
          priority
          quality={90}
        />
      </motion.div>

      {/* ── Overlay: base dark gradient ── */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

      {/* ── Overlay: purple atmospheric glow ── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 10% 90%, var(--color-gra-purple) 0%, transparent 60%)",
          opacity: 0.35,
        }}
      />

      {/* ── Overlay: noise texture ── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-16 sm:pb-20 lg:pb-24 pt-32">
        <div className="grid lg:grid-cols-12 gap-y-10 lg:gap-x-8 items-end">

          {/* ── Left: Main Copy ── */}
          <div className="lg:col-span-8 xl:col-span-7">

            {/* Eyebrow badge */}
            <motion.div {...fadeIn(0.1)} className="inline-flex items-center gap-2 mb-6 sm:mb-8">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white/90 text-xs font-medium tracking-widest uppercase">
                <Sparkles size={11} className="text-[var(--color-gra-purple)]" strokeWidth={2.5} />
                Solusi Digital Terpercaya
              </span>
            </motion.div>

            {/* Headline */}
            <div className="overflow-hidden mb-5 sm:mb-7">
              <motion.h1
                {...fadeUp(0.2)}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-black text-white leading-[1.05] tracking-tight"
              >
                Elevasi Bisnis Anda{" "}
                <br className="hidden sm:block" />
                dengan{" "}
                <span
                  className="relative inline-block"
                  style={{ color: "var(--color-gra-purple)" }}
                >
                  Solusi Digital
                  {/* Underline accent */}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.85 }}
                    className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full origin-left"
                    style={{ backgroundColor: "var(--color-gra-purple)", opacity: 0.7 }}
                  />
                </span>
                <br />
                Terintegrasi.
              </motion.h1>
            </div>

            {/* Sub-headline */}
            <motion.p
              {...fadeUp(0.4)}
              className="text-white/65 text-base sm:text-lg leading-relaxed max-w-xl mb-8 sm:mb-10 font-light"
            >
              Dari website profesional hingga otomasi bisnis — kami hadir sebagai
              mitra strategis untuk mempercepat pertumbuhan digital Anda.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div {...fadeUp(0.55)} className="flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Primary CTA */}
              <Link
                href="/layanan"
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
                style={{ backgroundColor: "var(--color-gra-purple)" }}
              >
                <span className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300 rounded-full" />
                <span className="relative z-10">Mulai Sekarang</span>
                <ArrowRight
                  size={15}
                  strokeWidth={2.5}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>

              {/* Secondary CTA */}
              <Link
                href="/portofolio"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white/90 border border-white/25 bg-white/8 backdrop-blur-sm hover:bg-white/15 hover:border-white/40 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
              >
                Lihat Portofolio
                <span className="w-4 h-px bg-white/50 group-hover:w-6 transition-all duration-300 rounded-full" />
              </Link>
            </motion.div>
          </div>

          {/* ── Right: Service Tags + Stats ── */}
          <div className="lg:col-span-4 xl:col-span-5 flex flex-col gap-6 lg:items-end">

            {/* Service tags */}
            <div>
              <motion.p
                {...fadeIn(0.7)}
                className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-3 lg:text-right"
              >
                Layanan Kami
              </motion.p>
              <motion.div
                variants={tagContainer}
                initial="initial"
                animate="animate"
                className="flex flex-wrap gap-2 lg:justify-end"
              >
                {SERVICES.map((service) => (
                  <motion.span
                    key={service}
                    variants={tagItem}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-white/80 border border-white/15 bg-white/8 backdrop-blur-sm hover:border-[var(--color-gra-purple)]/60 hover:bg-[var(--color-gra-purple)]/15 hover:text-white transition-all duration-200 cursor-default"
                  >
                    {service}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            {/* Divider */}
            <motion.div
              {...fadeIn(1.0)}
              className="hidden lg:block w-full h-px bg-white/10"
            />

            {/* Stats row */}
            <motion.div
              {...fadeUp(1.0)}
              className="hidden lg:flex items-center gap-6 lg:justify-end"
            >
              {[
                { value: "200+", label: "Klien Aktif" },
                { value: "98%", label: "Kepuasan" },
                { value: "3 Thn", label: "Pengalaman" },
              ].map((stat) => (
                <div key={stat.label} className="text-right">
                  <div className="text-xl font-black text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-white/45 font-medium tracking-wide uppercase mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* ── Scroll indicator ── */}
        <motion.div
          {...fadeIn(1.3)}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-white/30 text-[10px] tracking-[0.25em] uppercase font-medium">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" as const }}
            className="w-px h-6 bg-gradient-to-b from-white/40 to-transparent rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
}