"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    nav_menu: "Menu", nav_gallery: "Gallery", nav_about: "About", nav_order: "Order", nav_contact: "Contact",
    hero_headline: "Where Every Meal Tells a Story",
    hero_subhead: "Authentic Ethiopian cuisine in the heart of Washington DC",
    cta_view_menu: "View Menu", cta_order_online: "Order Online",
    order_uber: "Order on UberEats", order_doordash: "Order on DoorDash",
    section_menu: "OUR MENU", section_experience: "THE EXPERIENCE", section_order: "ORDER ONLINE",
    section_order_sub: "Get Selam Kitchen delivered straight to your door",
    section_story: "OUR STORY", also_pickup: "Also available for pickup — call (202) 555-0147",
    about_owner: "Tigist Tadesse", about_founded: "Founded 2012",
    about_story: "What started as a small family kitchen has grown into one of DC's most beloved Ethiopian restaurants. Every dish is made from recipes passed down through generations — because food is how we remember where we come from. All of our spices are hand dried, roasted and ground in Ethiopia and shipped fresh to our kitchen.",
    form_name: "Name", form_email: "Email", form_message: "Message", form_send: "Send",
    form_success: "Message sent! We'll get back to you soon.",
    footer_by: "Site by Walia Studios", footer_copyright: "© 2026 Selam Kitchen. Washington, DC.",
    open_now: "Open Now", closed: "Closed", hours: "Hours & Location",
    mon_thu: "Mon–Thu", fri_sat: "Fri–Sat", sun: "Sun",
    hours_mon: "11:00 AM – 10:00 PM", hours_fri: "11:00 AM – 11:00 PM", hours_sun: "12:00 PM – 9:00 PM",
    address: "2847 18th St NW, Washington DC 20009", phone: "(202) 555-0147", email: "hello@selamkitchen.com",
    tab_appetizers: "Appetizers", tab_vegetarian: "Vegetarian", tab_chicken_lamb: "Chicken & Lamb", tab_beef: "Beef", tab_drinks: "Drinks",
  },
  am: {
    nav_menu: "ምናሌ", nav_gallery: "ጋሌሪ", nav_about: "ስለ እኛ", nav_order: "ትዕዛዝ", nav_contact: "ያግኙን",
    hero_headline: "እያንዳንዱ ምግብ ታሪክ ይነግራል",
    hero_subhead: "በዋሺንግተን ዲሲ ልብ ውስጥ እውነተኛ የኢትዮጵያ ምግብ",
    cta_view_menu: "ምናሌ ይመልከቱ", cta_order_online: "በመስመር ላይ ይዘዙ",
    order_uber: "በ UberEats ይዘዙ", order_doordash: "በ DoorDash ይዘዙ",
    section_menu: "ምናሌችን", section_experience: "ተሞክሮው", section_order: "በመስመር ላይ ይዘዙ",
    section_order_sub: "ሰላም ኪቸን በቀጥታ ወደ በርዎ ይድረስ",
    section_story: "ታሪካችን", also_pickup: "ለመውሰጃም ይገኛል — (202) 555-0147 ይደውሉ",
    about_owner: "ቲግስት ታደሴ", about_founded: "በ 2012 ተመሠረተ",
    about_story: "እንደ ትንንሽ የቤተሰብ ኩሽና የጀመረው አሁን በዲሲ በጣም የሚወደድ የኢትዮጵያ ቤት ምግብ ሆኗል። እያንዳንዱ ምግብ ከትውልድ ወደ ትውልድ የተላለፉ አሰራሮች ይዘጋጃል። ቅመማችን ሁሉ በኢትዮጵያ በእጅ ይደርቃል፣ ይበጠራል እና ይፈጨዋል እና በትንሽ ወደ ኩሽናችን ይጫናል።",
    form_name: "ስም", form_email: "ኢሜይል", form_message: "መልእክት", form_send: "ላክ",
    form_success: "መልእክት ተላልፏል! በቅርብ እንገልጣለን።",
    footer_by: "በ Walia Studios", footer_copyright: "© 2026 ሰላም ኪቸን። ዋሺንግተን፣ ዲሲ።",
    open_now: "አሁን ክፈት", closed: "ዝግ", hours: "ሰዓቶች እና አድራሻ",
    mon_thu: "ሰኞ–አርብ", fri_sat: "ዓርብ–ቅዳሜ", sun: "እሁድ",
    hours_mon: "11:00 ጡዋት – 10:00 ምሽት", hours_fri: "11:00 ጡዋት – 11:00 ምሽት", hours_sun: "12:00 ምሽት – 9:00 ምሽት",
    address: "2847 18th St NW, Washington DC 20009", phone: "(202) 555-0147", email: "hello@selamkitchen.com",
    tab_appetizers: "መክሸሻዎች", tab_vegetarian: "አትክልት", tab_chicken_lamb: "ዶሮ እና በግ", tab_beef: "ስጋ", tab_drinks: "መጠጦች",
  },
};

const U = (id: string, w = 600) => `https://images.unsplash.com/photo-${id}?w=${w}`;

const MENU_ITEMS: Record<string, { name: string; description: string; price: string; image: string }[]> = {
  appetizers: [
    { name: "Sambusa", description: "Crispy pastry filled with spiced lentils or beef. Served with dipping sauce.", price: "$8", image: U("1567188040759-fb8a883dc6d8") },
    { name: "Shero, Tomato & Onion", description: "Ground chickpeas with fresh tomato and onion. Mild or hot.", price: "$8", image: U("1546069901-ba9599a7e63c") },
    { name: "Spring Rolls", description: "Veggie spring rolls, crispy fried. Served with dipping sauce.", price: "$8", image: U("1497888329096-51c27beff665") },
    { name: "Tomato Salad", description: "Chopped tomato, onion, green chili in olive oil and lemon.", price: "$10", image: U("1540189543-6e6f9926065e") },
    { name: "House Salad", description: "Tomato, lettuce, olive oil in house dressing.", price: "$10", image: U("1512621776951-a57141f2eefd") },
  ],
  vegetarian: [
    { name: "Vegetarian Platter", description: "8 vegetarian stews: split peas, red lentils, shiro, cabbage, kale, beet, potato, carrot on injera.", price: "$18", image: U("1476224203421-9ac39bcb3327") },
    { name: "Misir Wat", description: "Spiced red lentils slow-cooked in berbere and niter kibbeh. Served with injera.", price: "$16", image: U("1546069901-ba9599a7e63c") },
    { name: "Shiro", description: "Creamy roasted chickpea powder stew with Ethiopian spices.", price: "$15", image: U("1512621776951-a57141f2eefd") },
    { name: "Gomen", description: "Collard greens sautéed with garlic and ginger.", price: "$14", image: U("1540420773420-3366772f4999") },
    { name: "Beyaynetu", description: "Fasting platter: misir, shiro, gomen, tikel gomen, fosolia on injera.", price: "$19", image: U("1476224203421-9ac39bcb3327") },
    { name: "Split Peas", description: "Steamed peas with onions. Served with injera.", price: "$16", image: U("1546069901-ba9599a7e63c") },
  ],
  chicken_lamb: [
    { name: "Doro Wat", description: "Slow-cooked chicken in rich berbere sauce with a whole egg. Served with injera.", price: "$22", image: U("1567188040759-fb8a883dc6d8") },
    { name: "Chicken Tibs", description: "Chicken breast stewed in berbere, onion, garlic and ginger. Served with injera.", price: "$23", image: U("1567188040759-fb8a883dc6d8") },
    { name: "Tibs", description: "Sautéed beef or lamb with onions, tomatoes, jalapeño and rosemary.", price: "$20", image: U("1544025162-d76694265947") },
    { name: "Spicy Lamb Stewed", description: "Tender lamb slow cooked in berbere, onion, garlic and ginger.", price: "$23", image: U("1544025162-d76694265947") },
    { name: "Lamb Stew", description: "Slow cooked lamb with curry, ginger and aromatic butter.", price: "$23", image: U("1544025162-d76694265947") },
    { name: "Key Tibs", description: "Mild spicy slow cooked lamb with curry, ginger, garlic and aromatic butter.", price: "$25", image: U("1544025162-d76694265947") },
  ],
  beef: [
    { name: "Kitfo", description: "Ethiopian steak tartare seasoned with mitmita and kibbeh. Raw or medium.", price: "$24", image: U("1558030006-450675393462") },
    { name: "Special Lalibela Kitfo", description: "Ground beef marinated in spicy, buttery aromatic sauce. Raw or medium.", price: "$23", image: U("1558030006-450675393462") },
    { name: "Gored Gored", description: "Rare beef marinated in awaze and aromatic butter.", price: "$25", image: U("1558030006-450675393462") },
    { name: "Titanic Tibs", description: "Beef barbecued with onions, garlic, ginger and jalapeño. Served with injera.", price: "$23", image: U("1558030006-450675393462") },
    { name: "Zilzil Tibs", description: "Slices of beef with onions, zucchini, carrots and green pepper.", price: "$25", image: U("1558030006-450675393462") },
  ],
  drinks: [
    { name: "Tej", description: "Traditional Ethiopian honey wine, lightly sweet and aromatic.", price: "Glass $12 / Bottle $40", image: U("1510812431401-41d2bd2722f3") },
    { name: "Ethiopian Coffee Ceremony", description: "Whole pot for 2. Freshly roasted, ground and brewed tableside.", price: "$20", image: U("1495474472287-4d71bcdd2085") },
    { name: "Espresso", description: "", price: "$3.50", image: U("1495474472287-4d71bcdd2085") },
    { name: "Cappuccino", description: "", price: "$4", image: U("1495474472287-4d71bcdd2085") },
    { name: "Fresh Ginger Tea", description: "", price: "$4", image: U("1556679343-c1786e0a4602") },
    { name: "Heineken", description: "", price: "$7", image: U("1608278898738-15a34cc7e8f4") },
    { name: "Corona", description: "", price: "$7", image: U("1608278898738-15a34cc7e8f4") },
  ],
};

const MENU_TABS = ["appetizers", "vegetarian", "chicken_lamb", "beef", "drinks"] as const;
const TAB_KEYS: Record<(typeof MENU_TABS)[number], string> = {
  appetizers: "tab_appetizers", vegetarian: "tab_vegetarian", chicken_lamb: "tab_chicken_lamb",
  beef: "tab_beef", drinks: "tab_drinks",
};

const HERO_IMG = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600";
const GALLERY_IMGS = [
  "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800",
  "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
  "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
  "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
  "https://images.unsplash.com/photo-1558030006-450675393462?w=800",
];
const ABOUT_IMG = "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800";
const MAP_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3102.738768889!2d-77.0415!3d38.921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b5582c2b2f0c31%3A0x0!2zMjg0NyAxOHRoIFN0IE5XLCBXYXNoaW5ndG9uLCBELkMuIDIwMDA5!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus";

function getIsOpen(): boolean {
  const d = new Date();
  const day = d.getDay();
  const mins = d.getHours() * 60 + d.getMinutes();
  if (day === 0) return mins >= 12 * 60 && mins < 21 * 60;
  if (day === 5 || day === 6) return mins >= 11 * 60 && mins < 23 * 60;
  return mins >= 11 * 60 && mins < 22 * 60;
}

const fadeUp = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

export default function HomePage() {
  const [locale, setLocale] = useState<"en" | "am">("en");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuTab, setMenuTab] = useState<(typeof MENU_TABS)[number]>("appetizers");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [formSent, setFormSent] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    setIsOpen(getIsOpen());
    const interval = setInterval(() => setIsOpen(getIsOpen()), 60000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const t = (key: string) => TRANSLATIONS[locale]?.[key] ?? TRANSLATIONS.en[key] ?? key;

  return (
    <>
      <header
        className="fixed left-0 right-0 top-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "rgba(13, 9, 7, 0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <a href="#" className="font-display text-2xl italic text-[var(--text)] md:text-3xl">Selam Kitchen</a>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#menu" className="font-body text-sm text-[var(--text)] hover:text-[var(--gold)]">{t("nav_menu")}</a>
            <a href="#gallery" className="font-body text-sm text-[var(--text)] hover:text-[var(--gold)]">{t("nav_gallery")}</a>
            <a href="#about" className="font-body text-sm text-[var(--text)] hover:text-[var(--gold)]">{t("nav_about")}</a>
            <a href="#order" className="font-body text-sm text-[var(--text)] hover:text-[var(--gold)]">{t("nav_order")}</a>
            <a href="#contact" className="font-body text-sm text-[var(--text)] hover:text-[var(--gold)]">{t("nav_contact")}</a>
            <div className="flex rounded-full border border-[var(--muted)]/50 bg-[var(--surface)]/80 p-0.5">
              <button type="button" onClick={() => setLocale("en")} className={`rounded-full px-3 py-1 text-sm ${locale === "en" ? "bg-[var(--gold)] text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--text)]"}`}>EN</button>
              <button type="button" onClick={() => setLocale("am")} className={`rounded-full px-3 py-1 text-sm ${locale === "am" ? "bg-[var(--gold)] text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--text)]"}`}>አማርኛ</button>
            </div>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex rounded-full border border-[var(--muted)]/50 p-0.5">
              <button type="button" onClick={() => setLocale("en")} className={`rounded-full px-2 py-1 text-xs ${locale === "en" ? "bg-[var(--gold)] text-[var(--bg)]" : "text-[var(--muted)]"}`}>EN</button>
              <button type="button" onClick={() => setLocale("am")} className={`rounded-full px-2 py-1 text-xs ${locale === "am" ? "bg-[var(--gold)] text-[var(--bg)]" : "text-[var(--muted)]"}`}>አማ</button>
            </div>
            <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-[var(--text)]" aria-label="Menu">{mobileOpen ? "×" : "☰"}</button>
          </div>
        </nav>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="border-t border-[var(--muted)]/20 bg-[var(--surface)] md:hidden">
              <div className="flex flex-col gap-1 px-4 py-4">
                <a href="#menu" onClick={() => setMobileOpen(false)} className="py-2 font-body text-[var(--text)]">{t("nav_menu")}</a>
                <a href="#gallery" onClick={() => setMobileOpen(false)} className="py-2 font-body text-[var(--text)]">{t("nav_gallery")}</a>
                <a href="#about" onClick={() => setMobileOpen(false)} className="py-2 font-body text-[var(--text)]">{t("nav_about")}</a>
                <a href="#order" onClick={() => setMobileOpen(false)} className="py-2 font-body text-[var(--text)]">{t("nav_order")}</a>
                <a href="#contact" onClick={() => setMobileOpen(false)} className="py-2 font-body text-[var(--text)]">{t("nav_contact")}</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <Image src={HERO_IMG} alt="" fill className="object-cover" priority sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/85" />
          </div>
          <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="font-display text-4xl font-semibold text-[var(--text)] md:text-5xl lg:text-6xl">{t("hero_headline")}</motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5 }} className="mt-4 font-body text-lg text-[var(--text)]/95 md:text-xl">{t("hero_subhead")}</motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href="#menu" className="rounded-md bg-[var(--gold)] px-8 py-3 font-body text-sm font-medium text-[var(--bg)] hover:opacity-90">{t("cta_view_menu")}</a>
              <a href="#order" className="rounded-md border-2 border-[var(--text)] bg-transparent px-8 py-3 font-body text-sm font-medium text-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--bg)]">{t("cta_order_online")}</a>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a href="#" target="_blank" rel="noopener noreferrer" className="rounded-md bg-black px-5 py-2.5 font-body text-sm font-medium text-[#2eb84c]">{t("order_uber")}</a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="rounded-md bg-[#e60a2b] px-5 py-2.5 font-body text-sm font-medium text-white">{t("order_doordash")}</a>
            </motion.div>
          </div>
        </section>

        <motion.section {...fadeUp} transition={{ duration: 0.4 }} className="bg-[var(--surface)] py-6">
          <div className="mx-auto max-w-6xl px-4 text-center font-body text-[var(--muted)] md:px-6">
            <span className="font-medium text-[var(--text)]">Est. 2012</span><span className="mx-3">·</span><span>50+ Dishes</span><span className="mx-3">·</span><span>4.9 ★ Rating</span>
          </div>
        </motion.section>

        <section id="menu" className="scroll-mt-20 bg-[var(--bg)] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.h2 {...fadeUp} className="font-display text-2xl font-semibold tracking-widest text-[var(--gold)] md:text-3xl">{t("section_menu")}</motion.h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {MENU_TABS.map((tab) => (
                <button key={tab} type="button" onClick={() => setMenuTab(tab)} className={`rounded-md px-4 py-2 font-body text-sm font-medium ${menuTab === tab ? "bg-[var(--gold)] text-[var(--bg)]" : "bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--surface)]/80"}`}>
                  {t(TAB_KEYS[tab])}
                </button>
              ))}
            </div>
            <motion.div key={menuTab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {MENU_ITEMS[menuTab].map((item, i) => (
                <motion.article key={item.name + i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} whileHover={{ y: -4 }} className="overflow-hidden rounded-lg border border-[var(--muted)]/20 bg-[var(--surface)]">
                  <div className="relative aspect-[4/3]"><Image src={item.image} alt={item.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" /></div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[var(--text)]">{item.name}</h3>
                      <span className="shrink-0 font-body text-sm font-medium text-[var(--gold)]">{item.price}</span>
                    </div>
                    {item.description ? <p className="mt-1 font-body text-sm text-[var(--muted)]">{item.description}</p> : null}
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-20 bg-[var(--surface)] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.h2 {...fadeUp} className="font-display text-2xl font-semibold tracking-widest text-[var(--gold)] md:text-3xl">{t("section_experience")}</motion.h2>
            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
              {GALLERY_IMGS.map((src, i) => (
                <motion.button key={src} type="button" {...fadeUp} transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.02 }} onClick={() => setLightboxIndex(i)} className="relative aspect-[4/3] overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--gold)]">
                  <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" onClick={() => setLightboxIndex(null)}>
              <button type="button" onClick={() => setLightboxIndex(null)} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white" aria-label="Close">×</button>
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()}>
                <Image src={GALLERY_IMGS[lightboxIndex]} alt="" width={1200} height={800} className="max-h-[90vh] w-auto rounded-lg object-contain" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <section id="hours" className="scroll-mt-20 bg-[var(--bg)] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.h2 {...fadeUp} className="font-display text-2xl font-semibold tracking-widest text-[var(--gold)] md:text-3xl">{t("hours")}</motion.h2>
            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              <motion.div {...fadeUp} className="rounded-lg border border-[var(--muted)]/20 bg-[var(--surface)] p-6">
                <span className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${isOpen ? "bg-green-600/80 text-white" : "bg-red-600/80 text-white"}`}>{isOpen ? t("open_now") : t("closed")}</span>
                <table className="mt-4 w-full font-body text-sm text-[var(--text)]">
                  <tbody>
                    <tr><td className="py-1 pr-4 text-[var(--muted)]">{t("mon_thu")}</td><td>{t("hours_mon")}</td></tr>
                    <tr><td className="py-1 pr-4 text-[var(--muted)]">{t("fri_sat")}</td><td>{t("hours_fri")}</td></tr>
                    <tr><td className="py-1 pr-4 text-[var(--muted)]">{t("sun")}</td><td>{t("hours_sun")}</td></tr>
                  </tbody>
                </table>
                <p className="mt-4 font-body text-[var(--muted)]">{t("address")}</p>
              </motion.div>
              <motion.div {...fadeUp} className="overflow-hidden rounded-lg">
                <iframe title="Map" src={MAP_URL} width="100%" height="300" style={{ border: 0 }} allowFullScreen loading="lazy" className="h-[300px] w-full" />
              </motion.div>
            </div>
          </div>
        </section>

        <section id="order" className="scroll-mt-20 bg-[var(--surface)] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 text-center md:px-6">
            <motion.h2 {...fadeUp} className="font-display text-2xl font-semibold tracking-widest text-[var(--gold)] md:text-3xl">{t("section_order")}</motion.h2>
            <motion.p {...fadeUp} className="mt-4 font-body text-[var(--text)]/90">{t("section_order_sub")}</motion.p>
            <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href="#" target="_blank" rel="noopener noreferrer" className="rounded-md bg-black px-8 py-4 font-body text-base font-medium text-[#2eb84c]">{t("order_uber")}</a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="rounded-md bg-[#e60a2b] px-8 py-4 font-body text-base font-medium text-white">{t("order_doordash")}</a>
            </motion.div>
            <p className="mt-6 font-body text-sm text-[var(--muted)]">{t("also_pickup")}</p>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 bg-[var(--bg)] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <motion.h2 {...fadeUp} className="font-display text-2xl font-semibold tracking-widest text-[var(--gold)] md:text-3xl">{t("section_story")}</motion.h2>
            <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
              <motion.div {...fadeUp} className="relative aspect-[3/4] overflow-hidden rounded-lg">
                <Image src={ABOUT_IMG} alt={t("about_owner")} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </motion.div>
              <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
                <h3 className="font-display text-2xl font-semibold text-[var(--text)]">{t("about_owner")}</h3>
                <p className="mt-1 font-body text-sm text-[var(--gold)]">{t("about_founded")}</p>
                <p className="mt-6 font-body leading-relaxed text-[var(--text)]/90">{t("about_story")}</p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-[var(--surface)] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2">
              <motion.div {...fadeUp}>
                <p className="font-body text-[var(--text)]">{t("address")}</p>
                <p className="mt-2 font-body text-[var(--text)]">{t("phone")}</p>
                <a href={`mailto:${t("email")}`} className="mt-2 inline-block font-body text-[var(--gold)] hover:underline">{t("email")}</a>
              </motion.div>
              <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="rounded-lg border border-[var(--muted)]/20 bg-[var(--bg)] p-6">
                {formSent ? (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-body text-[var(--gold)]">{t("form_success")}</motion.p>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setFormSent(true); }} className="space-y-4">
                    <input type="text" required placeholder={t("form_name")} className="w-full rounded-md border border-[var(--muted)]/40 bg-[var(--surface)] px-3 py-2 font-body text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--gold)] focus:outline-none" />
                    <input type="email" required placeholder={t("form_email")} className="w-full rounded-md border border-[var(--muted)]/40 bg-[var(--surface)] px-3 py-2 font-body text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--gold)] focus:outline-none" />
                    <textarea rows={4} required placeholder={t("form_message")} className="w-full rounded-md border border-[var(--muted)]/40 bg-[var(--surface)] px-3 py-2 font-body text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--gold)] focus:outline-none" />
                    <button type="submit" className="w-full rounded-md bg-[var(--gold)] py-3 font-body font-medium text-[var(--bg)] hover:opacity-90">{t("form_send")}</button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        <motion.footer {...fadeUp} className="border-t border-[var(--muted)]/20 bg-[var(--bg)] py-12">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <a href="#" className="font-display text-2xl italic text-[var(--text)]">Selam Kitchen</a>
            <div className="mt-4 flex flex-wrap gap-6">
              <a href="#menu" className="font-body text-sm text-[var(--muted)] hover:text-[var(--text)]">{t("nav_menu")}</a>
              <a href="#gallery" className="font-body text-sm text-[var(--muted)] hover:text-[var(--text)]">{t("nav_gallery")}</a>
              <a href="#about" className="font-body text-sm text-[var(--muted)] hover:text-[var(--text)]">{t("nav_about")}</a>
              <a href="#order" className="font-body text-sm text-[var(--muted)] hover:text-[var(--text)]">{t("nav_order")}</a>
              <a href="#contact" className="font-body text-sm text-[var(--muted)] hover:text-[var(--text)]">{t("nav_contact")}</a>
            </div>
            <p className="mt-8 font-body text-center text-sm text-[var(--muted)]">{t("footer_copyright")}</p>
            <p className="mt-1 font-body text-center text-xs text-[var(--muted)]">{t("footer_by")}</p>
          </div>
        </motion.footer>
      </main>
    </>
  );
}
