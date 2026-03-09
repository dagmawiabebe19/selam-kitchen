"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import type { MenuItem } from "@/data/menuItems";

type MenuCardProps = {
  item: MenuItem;
  onAdd?: () => void;
};

export function MenuCard({ item, onAdd }: MenuCardProps) {
  const { t } = useLanguage();
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(item);
    onAdd?.();
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group overflow-hidden rounded-lg border border-[var(--color-muted)]/20 bg-surface"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-xl font-semibold text-ivory">
            {item.name}
          </h3>
          <span className="font-body text-amber">${item.price}</span>
        </div>
        <p className="mt-1 font-body text-sm text-muted">{item.amharic}</p>
        <p className="mt-2 font-body text-sm text-muted leading-relaxed">
          {item.description}
        </p>
        <button
          type="button"
          onClick={handleAdd}
          className="mt-4 w-full rounded-md border border-terracotta/60 bg-terracotta/20 py-2 font-body text-sm font-medium text-amber transition-colors hover:bg-terracotta/40"
        >
          {t("add_to_order")}
        </button>
      </div>
    </motion.article>
  );
}
