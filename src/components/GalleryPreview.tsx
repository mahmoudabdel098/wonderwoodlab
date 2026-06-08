"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function GalleryPreview() {
  return (
    <section className="relative py-14 sm:py-32 px-5 sm:px-6 lg:px-10 bg-surface/40">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 sm:gap-8">
          <SectionHeading
            eyebrow="Galleria"
            title={
              <>
                Pezzi unici, <span className="italic text-accent">storie uniche.</span>
              </>
            }
          />
          <Reveal>
            <Link
              href="/galleria"
              className="group inline-flex items-center gap-2 text-accent active:gap-3 hover:gap-3 transition-all"
            >
              Vedi tutta la galleria
              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </Reveal>
        </div>

        {/* DESKTOP: layout staggered con margine */}
        <div className="mt-12 sm:mt-16 hidden md:grid gap-6 grid-cols-4">
          {site.gallery.map((item, i) => {
            const tall = i % 2 === 0;
            return (
              <Reveal key={item.src} delay={i * 0.08}>
                <Link
                  href="/galleria"
                  className="group relative block overflow-hidden rounded-2xl"
                  style={{
                    aspectRatio: tall ? "3 / 4.4" : "3 / 3.6",
                    marginTop: tall ? 0 : "2.5rem",
                  }}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="25vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
                  <div className="absolute top-5 left-5 font-display text-5xl text-foreground/15 group-hover:text-accent/40 transition-colors duration-700">
                    0{i + 1}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="text-accent text-[10px] tracking-[0.3em] uppercase mb-1">
                      Linea
                    </div>
                    <div className="font-display text-2xl leading-tight">
                      {item.title}
                    </div>
                    <div className="text-foreground/60 text-sm mt-1.5 max-h-0 overflow-hidden group-hover:max-h-20 transition-[max-height] duration-500">
                      {item.description}
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* MOBILE: carousel orizzontale snap, foto pulite con caption sotto */}
        <div className="mt-8 md:hidden -mx-5">
          <div className="snap-x-container flex gap-3 overflow-x-auto px-5 pb-4">
            {site.gallery.map((item, i) => (
              <motion.div
                key={item.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="snap-x-item shrink-0 w-[78%]"
              >
                <Link href="/galleria" className="block group">
                  {/* Foto pulita, nessun overlay scuro né bordo */}
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="80vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-background/70 backdrop-blur border border-white/10 text-[9px] tracking-[0.3em] uppercase text-accent">
                      Scopri
                    </div>
                  </div>
                  {/* Caption sotto la foto */}
                  <div className="mt-3 px-1 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-accent text-[9px] tracking-[0.3em] uppercase mb-0.5">
                        Linea 0{i + 1}
                      </div>
                      <div className="font-display text-lg leading-tight">
                        {item.title}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-accent/70 shrink-0 mt-1"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
            <div className="shrink-0 w-2" />
          </div>

          <div className="flex items-center justify-center gap-2 mt-3 text-foreground/40 text-[10px] tracking-[0.3em] uppercase">
            <span>scorri</span>
            <motion.span
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
