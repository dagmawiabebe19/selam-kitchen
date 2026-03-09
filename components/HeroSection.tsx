"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const heroImage =
  "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=1600";

const heroTitleVariants = {
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
  hidden: {},
};

export function HeroSection() {
  const { t } = useLanguage();
  const [offset, setOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const height = containerRef.current.offsetHeight;
        if (rect.top < 0 && rect.bottom > 0) {
          setOffset((-rect.top / height) * 30);
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const titleWords = t("hero_title").split(" ");
  const subtitle = t("hero_subtitle");

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[100vh] items-center justify-center overflow-hidden"
      role="region"
      aria-label="Hero"
    >
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 h-[120%] w-full transition-transform duration-100 ease-out"
          style={{ transform: `translateY(${offset * 0.3}px)` }}
        >
          <Image
            src={heroImage}
            alt="Ethiopian cuisine"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <motion.h1
          className="font-display text-5xl font-bold tracking-tight text-ivory md:text-7xl lg:text-8xl"
          initial="hidden"
          animate="visible"
          variants={heroTitleVariants}
        >
          {titleWords.map((word, i) => (
            <motion.span
              key={i}
              className="mr-[0.25em] inline-block"
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="mt-6 font-display text-xl text-amber md:text-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + titleWords.length * 0.15, duration: 0.5, ease: "easeOut" }}
        >
          {subtitle}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5 + titleWords.length * 0.15 + 0.2,
            duration: 0.5,
            ease: "easeOut",
          }}
        >
          <Link
            href="/menu"
            className="rounded-md bg-terracotta px-8 py-3 font-body text-sm font-medium text-ivory transition-colors hover:bg-terracotta/90"
          >
            {t("hero_cta_menu")}
          </Link>
          <Link
            href="/order"
            className="rounded-md border border-amber/60 bg-amber/10 px-8 py-3 font-body text-sm font-medium text-amber transition-colors hover:bg-amber/20"
          >
            {t("hero_cta_order")}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
