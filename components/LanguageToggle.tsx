"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/data/translations";

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex rounded-md border border-[var(--color-muted)]/40 bg-surface/60 p-0.5">
      {(["en", "am"] as Locale[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          className={`min-w-[3rem] rounded px-2 py-1 text-sm font-medium transition-colors ${
            locale === l
              ? "bg-terracotta text-ivory"
              : "text-muted hover:text-ivory"
          }`}
        >
          {l === "en" ? "EN" : "አማርኛ"}
        </button>
      ))}
    </div>
  );
}
