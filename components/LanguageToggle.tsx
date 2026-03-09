"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/data/translations";

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex rounded-full border border-[var(--color-muted)]/40 bg-surface/60 p-1">
      {(["en", "am"] as Locale[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          className={`min-w-[3.25rem] rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
            locale === l
              ? "bg-terracotta text-[#F5EDD6]"
              : "text-muted hover:text-[#F5EDD6]"
          }`}
        >
          {l === "en" ? "EN" : "አማርኛ"}
        </button>
      ))}
    </div>
  );
}
