"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { LanguageToggle } from "./LanguageToggle";
import { CartDrawer } from "./CartDrawer";

const navLinks = [
  { href: "/menu", key: "nav_menu" as const },
  { href: "/order", key: "nav_order" as const },
  { href: "/about", key: "nav_about" as const },
  { href: "/contact", key: "nav_contact" as const },
];

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed left-0 right-0 top-0 z-50 border-b border-[var(--color-muted)]/10"
        style={{
          backgroundColor: "rgba(13, 9, 5, 0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <Link
            href="/"
            className="font-display text-3xl font-semibold text-[#F5EDD6] md:text-4xl"
          >
            Selam Kitchen
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map(({ href, key }) => (
              <Link
                key={href}
                href={href}
                className={`nav-link relative font-body text-base font-medium text-[#F5EDD6] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#E8C87A] after:transition-all after:duration-200 after:content-[''] hover:after:w-full ${
                  pathname === href ? "after:w-full after:bg-[#E8C87A]" : ""
                }`}
              >
                {t(key)}
              </Link>
            ))}
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative rounded-md border border-[var(--color-muted)]/40 bg-surface/60 px-4 py-2 text-base font-medium text-[#F5EDD6] transition-colors hover:bg-surface"
            >
              {t("your_order")}
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-xs text-ivory">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative rounded-md border border-[var(--color-muted)]/40 p-2 text-ivory"
            >
              {totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-terracotta text-[10px] text-ivory">
                  {totalItems}
                </span>
              )}
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-md p-2 text-ivory"
              aria-label="Menu"
            >
              {mobileOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-[var(--color-muted)]/10 bg-background md:hidden"
            >
              <div className="flex flex-col gap-2 px-4 py-4">
                {navLinks.map(({ href, key }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2 font-body text-base ${
                      pathname === href ? "text-amber" : "text-[#F5EDD6]"
                    }`}
                  >
                    {t(key)}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
