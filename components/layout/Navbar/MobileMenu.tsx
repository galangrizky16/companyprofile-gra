"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS, type NavItem } from "./constants";

// ─── Animation Variants ───────────────────────────────────────────────────────

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const menuVariants = {
  hidden: { x: "100%", opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 300, damping: 32 },
  },
  exit: {
    x: "100%",
    opacity: 0,
    transition: { duration: 0.25, ease: "easeIn" as const },
  },
};

const listItemVariants = {
  hidden: { x: 20, opacity: 0 },
  visible: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: { delay: i * 0.06 + 0.1, duration: 0.25, ease: "easeOut" as const },
  }),
};

const subMenuVariants = {
  hidden: { height: 0, opacity: 0 },
  visible: {
    height: "auto",
    opacity: 1,
    transition: { duration: 0.25, ease: "easeOut" as const },
  },
  exit: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.2, ease: "easeIn" as const },
  },
};

// ─── Single Mobile Nav Item ───────────────────────────────────────────────────

interface MobileNavItemProps {
  item: NavItem;
  index: number;
  onClose: () => void;
}

function MobileNavItem({ item, index, onClose }: MobileNavItemProps) {
  const pathname = usePathname();
  const [isSubOpen, setIsSubOpen] = useState(false);

  const isActive =
    pathname === item.href ||
    item.subItems?.some((sub) => pathname === sub.href);

  if (!item.subItems) {
    return (
      <motion.div
        custom={index}
        variants={listItemVariants}
        initial="hidden"
        animate="visible"
      >
        <Link
          href={item.href}
          onClick={onClose}
          className={`
            flex items-center justify-between py-3.5 px-1
            text-base font-medium border-b border-gray-100
            transition-colors duration-200
            ${isActive
              ? "text-[var(--color-gra-purple)]"
              : "text-gray-800 hover:text-[var(--color-gra-purple)]"
            }
          `}
        >
          {item.label}
          {isActive && (
            <span className="w-2 h-2 rounded-full bg-[var(--color-gra-purple)] flex-shrink-0" />
          )}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      custom={index}
      variants={listItemVariants}
      initial="hidden"
      animate="visible"
      className="border-b border-gray-100"
    >
      <button
        onClick={() => setIsSubOpen((prev) => !prev)}
        className={`
          w-full flex items-center justify-between py-3.5 px-1
          text-base font-medium transition-colors duration-200
          ${isActive
            ? "text-[var(--color-gra-purple)]"
            : "text-gray-800 hover:text-[var(--color-gra-purple)]"
          }
        `}
        aria-expanded={isSubOpen}
      >
        <span className="flex items-center gap-2">
          {item.label}
          {isActive && (
            <span className="w-2 h-2 rounded-full bg-[var(--color-gra-purple)]" />
          )}
        </span>
        <motion.span
          animate={{ rotate: isSubOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={17} strokeWidth={2.5} className="text-gray-400" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isSubOpen && (
          <motion.div
            variants={subMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden"
          >
            <div className="pb-2 pl-3 space-y-0.5">
              {item.subItems.map((sub) => {
                const isSubActive = pathname === sub.href;
                return (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={onClose}
                    className={`
                      flex items-center gap-2.5 py-2.5 px-2 rounded-lg text-sm
                      transition-colors duration-150
                      ${isSubActive
                        ? "bg-[var(--color-gra-purple)]/8 text-[var(--color-gra-purple)] font-medium"
                        : "text-gray-500 hover:text-[var(--color-gra-purple)] hover:bg-[var(--color-gra-purple)]/5"
                      }
                    `}
                  >
                    <span
                      className={`
                        w-1.5 h-1.5 rounded-full flex-shrink-0
                        ${isSubActive ? "bg-[var(--color-gra-purple)]" : "bg-gray-300"}
                      `}
                    />
                    {sub.label}
                    {isSubActive && (
                      <span className="ml-auto text-[10px] font-semibold text-[var(--color-gra-purple)] tracking-wide uppercase">
                        Aktif
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Main MobileMenu ──────────────────────────────────────────────────────────

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] lg:hidden"
            aria-hidden="true"
          />

          <motion.aside
            key="panel"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 z-50 h-full w-[80vw] max-w-[320px] bg-white shadow-2xl shadow-gray-900/20 flex flex-col lg:hidden"
            aria-label="Menu Navigasi Mobile"
          >
            {/* Header panel */}
            <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
              <span className="text-sm font-semibold tracking-widest text-[var(--color-gra-purple)] uppercase">
                Menu
              </span>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors duration-150"
                aria-label="Tutup menu"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M2 2l14 14M16 2L2 16" />
                </svg>
              </button>
            </div>

            {/* Nav items */}
            <nav className="flex-1 overflow-y-auto px-5 pt-2 pb-6">
              {NAV_ITEMS.map((item, i) => (
                <MobileNavItem key={item.href} item={item} index={i} onClose={onClose} />
              ))}
            </nav>

            {/* CTA bottom */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.25 }}
              className="px-5 pb-8"
            >
              <Link
                href="/kontak"
                onClick={onClose}
                className="block w-full text-center py-3 rounded-xl bg-[var(--color-gra-purple)] text-white text-sm font-semibold tracking-wide hover:opacity-90 active:scale-[0.98] transition-all duration-150"
              >
                Hubungi Kami
              </Link>
            </motion.div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}