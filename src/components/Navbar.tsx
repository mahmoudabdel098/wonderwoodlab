"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { InstagramIcon, FacebookIcon } from "./BrandIcons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[70] transition-all duration-500 ${
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-b border-white/5"
            : "bg-gradient-to-b from-background/60 via-background/30 to-transparent md:bg-transparent md:from-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2.5 group relative z-10">
            <span className="w-9 h-9 rounded-full bg-accent/15 border border-accent/30 grid place-items-center text-accent font-display text-xl">
              W
            </span>
            <span className="font-display text-lg sm:text-xl tracking-wide">
              Wonder Wood <span className="text-accent">Lab</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm tracking-wide text-foreground/80 hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contatti"
              className="ml-3 px-5 py-2.5 rounded-full bg-accent text-background text-sm font-medium hover:bg-accent-warm transition-colors"
            >
              Richiedi preventivo
            </Link>
          </nav>

          {/* Burger: tap zone 48x48 con icona 44x44 */}
          <button
            aria-label="Apri menu"
            aria-expanded={open}
            type="button"
            className="md:hidden -mr-2 p-2.5 active:scale-90 transition-transform"
            onClick={() => setOpen(true)}
          >
            <span className="w-11 h-11 grid place-items-center rounded-full bg-background/60 backdrop-blur border border-white/15 text-foreground">
              <Menu size={22} strokeWidth={1.8} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] md:hidden overflow-y-auto"
          >
            <div className="absolute inset-0 bg-background" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,162,106,0.15),_transparent_50%)]" />
            <div className="absolute inset-0 grain" />

            <div className="relative flex flex-col min-h-full">
              <div className="flex items-center justify-between h-16 px-5 border-b border-white/5">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <span className="w-9 h-9 rounded-full bg-accent/15 border border-accent/30 grid place-items-center text-accent font-display text-xl">
                    W
                  </span>
                  <span className="font-display text-lg">
                    Wonder Wood <span className="text-accent">Lab</span>
                  </span>
                </Link>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Chiudi menu"
                  type="button"
                  className="-mr-2 p-2.5 active:scale-90 transition-transform"
                >
                  <span className="w-11 h-11 grid place-items-center rounded-full border border-white/10 bg-surface/60">
                    <X size={22} strokeWidth={1.8} />
                  </span>
                </button>
              </div>

              <nav className="flex-1 flex flex-col px-5 pt-8 pb-6">
                {site.nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-white/5"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between py-4 active:opacity-70"
                    >
                      <span className="font-display text-3xl text-foreground transition-colors">
                        {item.label}
                      </span>
                      <span className="text-accent/40 font-display text-sm">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-7"
                >
                  <Link
                    href="/contatti"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-accent text-background font-medium active:scale-[0.98] transition glow-accent"
                  >
                    Richiedi un preventivo
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 space-y-3 text-sm"
                >
                  <a
                    href={site.phoneHref}
                    className="flex items-center gap-3 text-foreground/80 active:text-accent"
                  >
                    <span className="w-9 h-9 rounded-full bg-accent/10 grid place-items-center text-accent shrink-0">
                      <Phone size={16} />
                    </span>
                    <span>{site.phone}</span>
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 text-foreground/80 active:text-accent"
                  >
                    <span className="w-9 h-9 rounded-full bg-accent/10 grid place-items-center text-accent shrink-0">
                      <Mail size={16} />
                    </span>
                    <span className="break-all">{site.email}</span>
                  </a>
                  <div className="flex items-start gap-3 text-foreground/70">
                    <span className="w-9 h-9 rounded-full bg-accent/10 grid place-items-center text-accent shrink-0">
                      <MapPin size={16} />
                    </span>
                    <span className="leading-relaxed pt-1.5 text-xs">
                      {site.address}
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-auto pt-8 flex gap-3"
                >
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-12 h-12 grid place-items-center rounded-full border border-white/10 active:border-accent active:text-accent"
                  >
                    <InstagramIcon />
                  </a>
                  <a
                    href={site.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-12 h-12 grid place-items-center rounded-full border border-white/10 active:border-accent active:text-accent"
                  >
                    <FacebookIcon />
                  </a>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
