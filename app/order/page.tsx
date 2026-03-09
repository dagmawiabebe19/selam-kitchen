"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { OrderSuccess } from "@/components/OrderSuccess";

export default function OrderPage() {
  const { t } = useLanguage();
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    pickupOrDelivery: "pickup" as "pickup" | "delivery",
    specialInstructions: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="px-4 py-24"
      >
        <OrderSuccess />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mx-auto max-w-6xl px-4 py-28 md:px-6"
    >
      <h1 className="section-heading font-display text-4xl tracking-wide text-ivory md:text-5xl">
        {t("your_order")}
      </h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3">
          {items.length === 0 ? (
            <div className="rounded-lg border border-[var(--color-muted)]/20 bg-surface p-8 text-center">
              <p className="font-body text-muted">{t("empty_cart")}</p>
              <Link
                href="/menu"
                className="mt-4 inline-block text-amber hover:underline"
              >
                {t("continue_shopping")}
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.li
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex items-center justify-between gap-4 rounded-lg border border-[var(--color-muted)]/20 bg-surface p-4"
                  >
                    <div>
                      <p className="font-body font-medium text-ivory">
                        {item.name}
                      </p>
                      <p className="font-body text-sm text-muted">
                        ${item.price} each
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="rounded border border-muted/40 px-2 py-1 text-muted hover:text-ivory"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-body text-ivory">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="rounded border border-muted/40 px-2 py-1 text-muted hover:text-ivory"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="rounded p-1 text-muted hover:text-terracotta"
                        aria-label={t("remove")}
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
          {items.length > 0 && (
            <p className="mt-6 font-body text-muted">
              {t("subtotal")}:{" "}
              <span className="font-semibold text-amber">
                ${subtotal.toFixed(2)}
              </span>
            </p>
          )}
        </div>

        <div className="lg:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-[var(--color-muted)]/20 bg-surface p-6"
          >
            <h2 className="font-display text-xl font-semibold text-ivory">
              {t("your_order")}
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1 block font-body text-sm text-muted"
                >
                  {t("full_name")}
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((d) => ({ ...d, fullName: e.target.value }))
                  }
                  className="w-full rounded-md border border-[var(--color-muted)]/40 bg-background px-3 py-2 font-body text-ivory placeholder:text-muted focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                  placeholder="Tigist Tadesse"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1 block font-body text-sm text-muted"
                >
                  {t("phone_number")}
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((d) => ({ ...d, phone: e.target.value }))
                  }
                  className="w-full rounded-md border border-[var(--color-muted)]/40 bg-background px-3 py-2 font-body text-ivory placeholder:text-muted focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                  placeholder="(202) 555-0147"
                />
              </div>
              <div>
                <span className="mb-2 block font-body text-sm text-muted">
                  {t("pickup")} / {t("delivery")}
                </span>
                <div className="flex gap-4">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="pickupOrDelivery"
                      checked={formData.pickupOrDelivery === "pickup"}
                      onChange={() =>
                        setFormData((d) => ({
                          ...d,
                          pickupOrDelivery: "pickup",
                        }))
                      }
                      className="text-terracotta focus:ring-amber"
                    />
                    <span className="font-body text-ivory">{t("pickup")}</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="pickupOrDelivery"
                      checked={formData.pickupOrDelivery === "delivery"}
                      onChange={() =>
                        setFormData((d) => ({
                          ...d,
                          pickupOrDelivery: "delivery",
                        }))
                      }
                      className="text-terracotta focus:ring-amber"
                    />
                    <span className="font-body text-ivory">{t("delivery")}</span>
                  </label>
                </div>
              </div>
              <div>
                <label
                  htmlFor="instructions"
                  className="mb-1 block font-body text-sm text-muted"
                >
                  {t("special_instructions")}
                </label>
                <textarea
                  id="instructions"
                  rows={3}
                  value={formData.specialInstructions}
                  onChange={(e) =>
                    setFormData((d) => ({
                      ...d,
                      specialInstructions: e.target.value,
                    }))
                  }
                  className="w-full rounded-md border border-[var(--color-muted)]/40 bg-background px-3 py-2 font-body text-ivory placeholder:text-muted focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                  placeholder="Allergies, timing, etc."
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={items.length === 0}
              className="mt-6 w-full rounded-md bg-terracotta py-3 font-body font-medium text-ivory transition-colors hover:bg-terracotta/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t("place_order")}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
