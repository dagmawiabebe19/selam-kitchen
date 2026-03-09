"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const values = [
  {
    keyTitle: "value_community_title" as const,
    keyDesc: "value_community" as const,
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    keyTitle: "value_authenticity_title" as const,
    keyDesc: "value_authenticity" as const,
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    keyTitle: "value_quality_title" as const,
    keyDesc: "value_quality" as const,
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
];

const pressQuotes = [
  "press_quote_1" as const,
  "press_quote_2" as const,
  "press_quote_3" as const,
];

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative h-[50vh] min-h-[320px]"
      >
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600"
          alt="Selam Kitchen interior"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="section-heading font-display text-4xl tracking-wide text-ivory md:text-5xl lg:text-6xl">
            {t("about_hero")}
          </h1>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:py-24"
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600"
              alt="Tigist Tadesse"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="section-heading font-display text-3xl tracking-wide text-amber">
              {t("owner_name")}
            </h2>
            <p className="mt-6 font-body leading-relaxed text-ivory/90">
              {t("owner_bio")}
            </p>
          </div>
        </div>
      </motion.section>

      <div className="divider-pattern" />

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:py-24"
      >
        <div className="grid gap-8 md:grid-cols-3">
          {values.map((v, i) => (
            <motion.div
              key={v.keyTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
              className="rounded-lg border border-[var(--color-muted)]/20 bg-surface p-6"
            >
              <div className="text-amber">{v.icon}</div>
              <h3 className="mt-4 font-display text-xl font-bold tracking-wide text-ivory">
                {t(v.keyTitle)}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ivory/90">
                {t(v.keyDesc)}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <div className="divider-cross">
        <div className="cross" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:py-24"
      >
        <h2 className="section-heading font-display text-2xl tracking-wide text-ivory">
          Press & Recognition
        </h2>
        <div className="mt-8 space-y-6">
          {pressQuotes.map((key) => (
            <blockquote
              key={key}
              className="border-l-2 border-amber/60 pl-6 font-display italic text-ivory/85"
            >
              &ldquo;{t(key)}&rdquo;
            </blockquote>
          ))}
        </div>
      </motion.section>
    </>
  );
}
