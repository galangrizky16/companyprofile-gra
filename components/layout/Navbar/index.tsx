"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";

import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import { BRAND_NAME, LOGO_PATH } from "./constants";

const SCROLL_THRESHOLD = 20;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  const headerClass = isScrolled
    ? "fixed top-0 left-0 right-0 z-30 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-[0_1px_12px_rgba(0,0,0,0.07)]"
    : "fixed top-0 left-0 right-0 z-30 transition-all duration-300 bg-white border-b border-gray-100";

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" as const }}
        className={headerClass}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 flex-shrink-0 group"
              aria-label={`${BRAND_NAME} - Halaman Utama`}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className="relative w-8 h-8"
              >
                <Image
                  src={LOGO_PATH}
                  alt={`${BRAND_NAME} Logo`}
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
              <div className="flex flex-col leading-none">
                <span className="text-[13px] font-black tracking-[0.12em] uppercase text-[var(--color-gra-purple)]">
                  GRA TECH
                </span>
                <span className="text-[9px] font-medium tracking-[0.22em] uppercase text-gray-400">
                  SOLUTION
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <NavLinks isScrolled={isScrolled} />

            {/* Right side */}
            <div className="flex items-center gap-3">
              <Link
                href="/kontak"
                className="hidden lg:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold tracking-wide bg-[var(--color-gra-purple)] text-white hover:opacity-90 shadow-sm transition-all duration-200"
              >
                Konsultasi Gratis
              </Link>

              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsMobileOpen(true)}
                aria-label="Buka menu navigasi"
                aria-expanded={isMobileOpen}
                className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-200"
              >
                <Menu size={22} strokeWidth={2} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom border on scroll */}
        <motion.div
          animate={{ opacity: isScrolled ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-0 left-0 right-0 h-px bg-[var(--color-gra-purple)]/20"
          aria-hidden="true"
        />
      </motion.header>

      <MobileMenu isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
}