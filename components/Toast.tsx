"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

export function Toast() {
  const { toast } = useCart();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-lg border border-amber/30 bg-surface px-4 py-2 shadow-lg"
        >
          <p className="font-body text-sm text-ivory">{toast}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
