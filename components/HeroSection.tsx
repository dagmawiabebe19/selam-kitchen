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
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(13,9,5,0.5) 0%, rgba(13,9,5,0.7) 50%, rgba(13,9,5,0.85) 100%)",
          }}
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:py-32">
        <motion.h1
          className="font-display text-6xl font-bold tracking-tight text-white md:text-8xl lg:text-9xl"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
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
          className="mt-8 font-display text-2xl text-[#F5EDD6] md:text-3xl"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + titleWords.length * 0.15, duration: 0.5, ease: "easeOut" }}
        >
          {subtitle}
        </motion.p>

        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-5"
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
            className="rounded-full bg-[#C4622D] px-8 py-4 font-body text-base font-medium text-white transition-colors hover:bg-[#b85526]"
          >
            {t("hero_cta_menu")}
          </Link>
          <Link
            href="/order"
            className="rounded-full border-2 border-[#E8C87A] bg-transparent px-8 py-4 font-body text-base font-medium text-[#E8C87A] transition-colors hover:bg-[#E8C87A] hover:text-[#0D0905]"
          >
            {t("hero_cta_order")}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
