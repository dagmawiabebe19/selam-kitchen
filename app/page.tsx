"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { HeroSection } from "@/components/HeroSection";
import { menuItems } from "@/data/menuItems";

const featuredIds = [1, 7, 10]; // Doro Wot, Beyaynetu, Tej
const featured = menuItems.filter((m) => featuredIds.includes(m.id));

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <HeroSection />

      <div className="divider-cross">
        <div className="cross" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:py-24"
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="section-heading font-display text-3xl tracking-wide text-amber md:text-4xl">
              {t("our_story")}
            </h2>
            <p className="mt-6 font-body leading-relaxed text-ivory/90">
              {t("story_copy")}
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800"
              alt="Ethiopian dining"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </motion.section>

      <div className="divider-pattern" />

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:py-24"
      >
<h2 className="section-heading font-display text-3xl tracking-wide text-ivory md:text-4xl">
        {t("featured_dishes")}
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-lg border border-[var(--color-muted)]/20 bg-surface"
            >
              <Link href="/menu">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-xl font-semibold text-ivory">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-body text-sm text-muted">
                    {item.amharic}
                  </p>
                  <p className="mt-2 font-body text-sm text-amber">
                    ${item.price}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/menu"
            className="inline-block rounded-md bg-terracotta px-8 py-3 font-body text-sm font-medium text-ivory transition-colors hover:bg-terracotta/90"
          >
            {t("hero_cta_menu")}
          </Link>
        </div>
      </motion.section>

      <div className="divider-cross">
        <div className="cross" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:py-24"
      >
<h2 className="section-heading font-display text-3xl tracking-wide text-ivory md:text-4xl">
        {t("hours_location")}
        </h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="rounded-lg border border-[var(--color-muted)]/20 bg-surface p-6">
            <h3 className="font-display text-lg font-bold tracking-wide text-amber">
              Hours
            </h3>
            <p className="mt-2 font-body text-ivory/90">
              Mon–Thu 11am–10pm
              <br />
              Fri–Sat 11am–11pm
              <br />
              Sun 12pm–9pm
            </p>
            <h3 className="mt-6 font-display text-lg font-bold tracking-wide text-amber">
              Address
            </h3>
            <p className="mt-2 font-body text-ivory/90">
              2847 18th St NW
              <br />
              Washington DC 20009
            </p>
          </div>
          <div className="overflow-hidden rounded-lg border border-[var(--color-muted)]/20">
            <iframe
              title="Selam Kitchen location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3102.738768889!2d-77.0415!3d38.921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b5582c2b2f0c31%3A0x0!2zMjg0NyAxOHRoIFN0IE5XLCBXYXNoaW5ndG9uLCBELkMuIDIwMDA5!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus"
              width="100%"
              height="280"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[280px] w-full"
            />
          </div>
        </div>
      </motion.section>
    </>
  );
}
