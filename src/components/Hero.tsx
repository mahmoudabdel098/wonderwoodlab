"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden grain isolate"
    >
      <motion.div style={{ y, opacity }} className="absolute inset-0 -z-10">
        <Image
          src="/images/tavolo-4.jpg"
          alt=""
          fill
          priority
          quality={90}
          className="object-cover object-[60%_center] md:object-[65%_center] scale-110"
          sizes="100vw"
        />
        {/* Mobile: overlay più scuro per leggibilità a tutto schermo */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/55 to-background md:bg-gradient-to-r md:from-background md:via-background/85 md:to-background/30" />
        <div className="absolute inset-0 hidden md:block bg-gradient-to-b from-background/40 via-transparent to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,162,106,0.18),_transparent_55%)]" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-36 pb-24 sm:pt-44 sm:pb-32 lg:pt-56 lg:pb-40 min-h-[100svh] flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/5 text-accent text-[10px] sm:text-xs tracking-widest uppercase mb-6 sm:mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="hidden sm:inline">Atelier artigianale · Dal cuore di Cisterna</span>
            <span className="sm:hidden">Atelier artigianale</span>
          </div>

          <h1 className="font-display text-[2.75rem] leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl text-foreground">
            Il tavolo non è
            <br />
            un mobile.
            <br />
            <span className="italic text-accent">È il centro di casa.</span>
          </h1>

          <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-foreground/70 max-w-xl leading-relaxed">
            Tavoli unici in legno massello e resina epossidica, modellati a
            mano. Niente serie, niente copie: solo pezzi nati per il tuo
            ambiente.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              href="/contatti"
              className="group inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-accent text-background font-medium hover:bg-accent-warm active:scale-[0.98] transition-all glow-accent"
            >
              Progetta il tuo tavolo
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-foreground/20 hover:border-accent hover:text-accent active:scale-[0.98] transition"
            >
              <Phone size={18} />
              <span className="sm:hidden">Chiamaci ora</span>
              <span className="hidden sm:inline">{site.phone}</span>
            </a>
          </div>
        </motion.div>

        {/* Indicatore scroll - solo desktop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="hidden md:block absolute bottom-10 left-1/2 -translate-x-1/2 text-foreground/40 text-xs tracking-[0.3em] uppercase"
        >
          <span className="inline-block animate-bounce">scorri</span>
        </motion.div>

        {/* Mobile: trust stat in fondo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="md:hidden mt-12 flex items-center gap-4 text-xs text-foreground/50"
        >
          <div className="flex -space-x-1">
            <div className="w-7 h-7 rounded-full bg-accent/30 border border-background" />
            <div className="w-7 h-7 rounded-full bg-accent/50 border border-background" />
            <div className="w-7 h-7 rounded-full bg-accent/70 border border-background" />
          </div>
          <div className="leading-tight">
            <div className="text-foreground/90 font-medium">100% artigianale</div>
            <div>Spedizione in tutta Italia</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
