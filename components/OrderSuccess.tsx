"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function OrderSuccess() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mx-auto max-w-md rounded-xl border border-amber/30 bg-surface p-8 text-center shadow-xl"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          delay: 0.2,
          type: "spring",
          stiffness: 200,
          damping: 15,
        }}
        className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-amber/20"
      >
        <svg
          className="h-8 w-8 text-amber"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </motion.div>
      <h2 className="font-display text-2xl font-semibold text-ivory">
        {t("order_success")}
      </h2>
      <p className="mt-2 font-body text-sm text-muted">
        We will contact you shortly to confirm your order.
      </p>
      <Link
        href="/menu"
        className="mt-6 inline-block rounded-md bg-terracotta px-6 py-2 font-body text-sm font-medium text-ivory transition-colors hover:bg-terracotta/90"
      >
        {t("continue_shopping")}
      </Link>
    </motion.div>
  );
}
