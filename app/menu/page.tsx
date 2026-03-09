"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { menuItems, type MenuCategory } from "@/data/menuItems";
import { MenuCard } from "@/components/MenuCard";
import Link from "next/link";

const categories: { id: MenuCategory | "all"; key: "all" | "meat" | "vegetarian" | "fasting" | "drinks" | "dessert" }[] = [
  { id: "all", key: "all" },
  { id: "meat", key: "meat" },
  { id: "vegetarian", key: "vegetarian" },
  { id: "fasting", key: "fasting" },
  { id: "drinks", key: "drinks" },
  { id: "dessert", key: "dessert" },
];

export default function MenuPage() {
  const { t } = useLanguage();
  const { totalItems, subtotal } = useCart();
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "all">("all");

  const filtered =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((m) => m.category === activeCategory);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="border-b border-[var(--color-muted)]/20 bg-surface/50 pb-4 pt-28"
      >
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h1 className="section-heading font-display text-4xl tracking-wide text-ivory md:text-5xl">
            {t("nav_menu")}
          </h1>
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map(({ id, key }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveCategory(id)}
                className={`rounded-md px-4 py-2 font-body text-sm font-medium transition-colors ${
                  activeCategory === id
                    ? "bg-terracotta text-ivory"
                    : "border border-[var(--color-muted)]/40 text-muted hover:text-ivory"
                }`}
              >
                {t(key)}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="mx-auto max-w-7xl px-4 py-12 pb-32 md:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-muted)]/20 bg-surface/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <p className="font-body text-sm text-muted">
            {totalItems} {t("items")} · ${subtotal.toFixed(2)}
          </p>
          <Link
            href="/order"
            className="rounded-md bg-terracotta px-6 py-2 font-body text-sm font-medium text-ivory transition-colors hover:bg-terracotta/90"
          >
            {t("view_order")}
          </Link>
        </div>
      </motion.div>
    </>
  );
}
