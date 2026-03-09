"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mx-auto max-w-6xl px-4 py-28 md:px-6"
    >
      <h1 className="section-heading font-display text-4xl tracking-wide text-ivory md:text-5xl">
        {t("get_in_touch")}
      </h1>

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-xl font-bold tracking-wide text-amber">
            {t("address_label")}
          </h2>
          <p className="mt-2 font-body text-ivory/90">
            2847 18th St NW
            <br />
            Washington DC 20009
          </p>
          <h2 className="mt-6 font-display text-xl font-bold tracking-wide text-amber">
            {t("phone_label")}
          </h2>
          <p className="mt-2 font-body text-ivory/90">(202) 555-0147</p>
          <h2 className="mt-6 font-display text-xl font-bold tracking-wide text-amber">
            {t("email_label")}
          </h2>
          <a
            href="mailto:hello@selamkitchen.com"
            className="mt-2 inline-block font-body text-amber hover:underline"
          >
            hello@selamkitchen.com
          </a>
          <h2 className="mt-6 font-display text-xl font-bold tracking-wide text-amber">
            {t("hours_label")}
          </h2>
          <p className="mt-2 font-body text-ivory/90">
            Mon–Thu 11am–10pm
            <br />
            Fri–Sat 11am–11pm
            <br />
            Sun 12pm–9pm
          </p>
        </div>

        <div className="rounded-lg border border-[var(--color-muted)]/20 bg-surface p-6">
          {sent ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-body text-lg text-amber"
            >
              {t("message_sent")}
            </motion.p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1 block font-body text-sm text-muted"
                >
                  {t("your_name")}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((d) => ({ ...d, name: e.target.value }))
                  }
                  className="w-full rounded-md border border-[var(--color-muted)]/40 bg-background px-3 py-2 font-body text-ivory placeholder:text-muted focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1 block font-body text-sm text-muted"
                >
                  {t("your_email")}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((d) => ({ ...d, email: e.target.value }))
                  }
                  className="w-full rounded-md border border-[var(--color-muted)]/40 bg-background px-3 py-2 font-body text-ivory placeholder:text-muted focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block font-body text-sm text-muted"
                >
                  {t("your_message")}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((d) => ({ ...d, message: e.target.value }))
                  }
                  className="w-full rounded-md border border-[var(--color-muted)]/40 bg-background px-3 py-2 font-body text-ivory placeholder:text-muted focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-terracotta py-3 font-body font-medium text-ivory transition-colors hover:bg-terracotta/90"
              >
                {t("send_message")}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="mt-12 overflow-hidden rounded-lg border border-[var(--color-muted)]/20">
        <iframe
          title="Selam Kitchen map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3102.738768889!2d-77.0415!3d38.921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b5582c2b2f0c31%3A0x0!2zMjg0NyAxOHRoIFN0IE5XLCBXYXNoaW5ndG9uLCBELkMuIDIwMDA5!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[400px] w-full"
        />
      </div>
    </motion.div>
  );
}
