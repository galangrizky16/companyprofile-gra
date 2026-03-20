"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS, type NavItem } from "./constants";

interface NavLinkItemProps {
  item: NavItem;
}

function NavLinkItem({ item }: NavLinkItemProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Cek apakah item atau salah satu sub-itemnya aktif
  const isActive =
    pathname === item.href ||
    item.subItems?.some((sub) => pathname === sub.href);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const baseLinkClass = `
    relative text-sm font-medium tracking-wide transition-colors duration-200 py-1
    ${isActive
      ? "text-[var(--color-gra-purple)]"
      : "text-gray-600 hover:text-[var(--color-gra-purple)]"
    }
  `;

  if (!item.subItems) {
    return (
      <motion.div whileHover={{ y: -1 }} transition={{ duration: 0.15 }}>
        <Link href={item.href} className={baseLinkClass}>
          <span className="relative">
            {item.label}
            {/* Garis bawah aktif */}
            <span
              className={`
                absolute -bottom-0.5 left-0 h-[2px] rounded-full
                bg-[var(--color-gra-purple)]
                transition-all duration-300
                ${isActive ? "w-full" : "w-0 group-hover:w-full"}
              `}
            />
          </span>
        </Link>
      </motion.div>
    );
  }

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <motion.button
        whileHover={{ y: -1 }}
        transition={{ duration: 0.15 }}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`${baseLinkClass} flex items-center gap-1 cursor-pointer`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="relative">
          {item.label}
          <span
            className={`
              absolute -bottom-0.5 left-0 h-[2px] rounded-full
              bg-[var(--color-gra-purple)]
              transition-all duration-300
              ${isActive ? "w-full" : "w-0"}
            `}
          />
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={14} strokeWidth={2.5} />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" as const }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 z-50"
          >
            {/* Dropdown arrow */}
            <div className="flex justify-center">
              <div className="w-2.5 h-2.5 bg-white border-l border-t border-gray-100 rotate-45 -mb-1.5 shadow-sm" />
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-xl shadow-gray-200/60 overflow-hidden py-1.5">
              {item.subItems.map((sub) => {
                const isSubActive = pathname === sub.href;
                return (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className={`
                      group flex items-center gap-2.5 px-4 py-2.5 text-sm
                      transition-colors duration-150
                      ${isSubActive
                        ? "bg-[var(--color-gra-purple)]/8 text-[var(--color-gra-purple)] font-medium"
                        : "text-gray-600 hover:bg-[var(--color-gra-purple)]/5 hover:text-[var(--color-gra-purple)]"
                      }
                    `}
                    onClick={() => setIsOpen(false)}
                  >
                    <span
                      className={`
                        w-1.5 h-1.5 rounded-full flex-shrink-0
                        transition-colors duration-150
                        ${isSubActive
                          ? "bg-[var(--color-gra-purple)]"
                          : "bg-gray-300 group-hover:bg-[var(--color-gra-purple)]"
                        }
                      `}
                    />
                    {sub.label}
                    {isSubActive && (
                      <span className="ml-auto w-1 h-4 rounded-full bg-[var(--color-gra-purple)]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface NavLinksProps {
  isScrolled: boolean;
}

export default function NavLinks({ isScrolled: _ }: NavLinksProps) {
  return (
    <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi Utama">
      {NAV_ITEMS.map((item) => (
        <NavLinkItem key={item.href} item={item} />
      ))}
    </nav>
  );
}