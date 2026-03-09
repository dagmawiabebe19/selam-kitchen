"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { t } = useLanguage();
  const { items, removeItem, updateQuantity, subtotal, totalItems } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
            aria-hidden
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-[var(--color-muted)]/20 bg-surface shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-muted)]/20 px-4 py-4">
              <h2 className="font-display text-xl font-semibold text-ivory">
                {t("your_order")}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded p-2 text-muted hover:text-ivory"
                aria-label="Close"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {items.length === 0 ? (
                <p className="font-body text-muted">{t("empty_cart")}</p>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="flex items-center justify-between gap-3 border-b border-[var(--color-muted)]/10 pb-4"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-body font-medium text-ivory">
                            {item.name}
                          </p>
                          <p className="font-body text-sm text-muted">
                            ${item.price} × {item.quantity}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="rounded border border-muted/40 px-2 py-0.5 text-muted hover:text-ivory"
                          >
                            −
                          </button>
                          <span className="w-6 text-center font-body text-sm text-ivory">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="rounded border border-muted/40 px-2 py-0.5 text-muted hover:text-ivory"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="rounded p-1 text-muted hover:text-terracotta"
                            aria-label={t("remove")}
                          >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
            {items.length > 0 && (
              <div className="border-t border-[var(--color-muted)]/20 px-4 py-4">
                <p className="font-body text-sm text-muted">
                  {t("subtotal")}:{" "}
                  <span className="font-medium text-amber">${subtotal.toFixed(2)}</span>
                </p>
                <Link
                  href="/order"
                  onClick={onClose}
                  className="mt-3 block w-full rounded-md bg-terracotta py-3 text-center font-body font-medium text-ivory transition-colors hover:bg-terracotta/90"
                >
                  {t("view_order")}
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
