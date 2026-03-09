"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

const footerLinks = [
  { href: "/menu", key: "nav_menu" as const },
  { href: "/order", key: "nav_order" as const },
  { href: "/about", key: "nav_about" as const },
  { href: "/contact", key: "nav_contact" as const },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--color-muted)]/20 bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href="/"
              className="font-display text-2xl font-semibold text-ivory"
            >
              Selam Kitchen
            </Link>
            <p className="mt-2 font-body text-sm text-muted">
              {t("hero_subtitle")}
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-display text-sm font-semibold text-amber">
              {t("hours_location")}
            </p>
            <p className="font-body text-sm text-muted">
              2847 18th St NW, Washington DC 20009
            </p>
            <p className="font-body text-sm text-muted">
              Mon–Thu 11am–10pm | Fri–Sat 11am–11pm | Sun 12pm–9pm
            </p>
            <p className="font-body text-sm text-muted">(202) 555-0147</p>
            <a
              href="mailto:hello@selamkitchen.com"
              className="font-body text-sm text-amber hover:underline"
            >
              hello@selamkitchen.com
            </a>
          </div>
          <nav className="flex flex-wrap gap-4">
            {footerLinks.map(({ href, key }) => (
              <Link
                key={href}
                href={href}
                className="font-body text-sm text-muted transition-colors hover:text-ivory"
              >
                {t(key)}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-10 border-t border-[var(--color-muted)]/20 pt-6">
          <p className="font-body text-center text-xs text-muted">
            © {new Date().getFullYear()} Selam Kitchen. Washington DC.
          </p>
        </div>
      </div>
    </footer>
  );
}
