"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { site } from "@/lib/site";

export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);
  const items = site.gallery;

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? null : (i - 1 + items.length) % items.length)),
    [items.length]
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? null : (i + 1) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, prev, next]);

  function onDragEnd(_: unknown, info: PanInfo) {
    const dx = info.offset.x;
    const dy = info.offset.y;
    const vx = info.velocity.x;
    if (Math.abs(dy) > 120 && Math.abs(dy) > Math.abs(dx)) {
      close();
      return;
    }
    if (dx < -80 || vx < -400) next();
    else if (dx > 80 || vx > 400) prev();
  }

  return (
    <>
      <div className="columns-2 lg:columns-3 gap-3 sm:gap-5 lg:gap-6 [column-fill:_balance]">
        {items.map((item, i) => (
          <motion.button
            key={item.src}
            onClick={() => setActive(i)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="block w-full mb-4 sm:mb-6 break-inside-avoid text-left"
            aria-label={`Apri ${item.title}`}
          >
            {/* Foto pulita, niente bg fallback né overlay che sembra cornice */}
            <div
              className="group relative w-full overflow-hidden rounded-xl sm:rounded-2xl"
              style={{ aspectRatio: `${item.width} / ${item.height}` }}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(min-width:1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* Solo desktop: overlay sottile al hover */}
              <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="hidden md:grid absolute top-3 right-3 w-10 h-10 rounded-full bg-background/60 backdrop-blur-md border border-white/15 text-foreground/90 place-items-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-500">
                <Expand size={16} />
              </div>
            </div>

            {/* Caption fuori dalla foto, stile Instagram */}
            <div className="mt-2 sm:mt-3 px-1">
              <div className="flex items-center justify-between gap-2">
                <div className="font-display text-sm sm:text-lg leading-tight">
                  {item.title}
                </div>
                <div className="text-accent/60 text-[9px] sm:text-[10px] tracking-[0.3em] uppercase shrink-0">
                  0{i + 1}
                </div>
              </div>
              <div className="hidden sm:block text-foreground/55 text-xs mt-1 line-clamp-2">
                {item.description}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox: immagine piena, nessun bordo */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-background"
            onClick={close}
          >
            {/* Sfondo: stessa foto blurrata che riempie i margini su mobile */}
            <div className="absolute inset-0 overflow-hidden md:hidden">
              <Image
                src={items[active].src}
                alt=""
                fill
                sizes="100vw"
                className="object-cover scale-150 blur-3xl opacity-50"
              />
              <div className="absolute inset-0 bg-background/40" />
            </div>

            <div
              className="absolute top-0 inset-x-0 flex items-center justify-between p-4 sm:p-5 z-10"
              style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}
            >
              <div
                className="px-3 py-1.5 rounded-full bg-background/70 backdrop-blur border border-white/10 text-accent text-[10px] tracking-[0.3em] uppercase"
                onClick={(e) => e.stopPropagation()}
              >
                {active + 1} / {items.length}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  close();
                }}
                className="w-11 h-11 grid place-items-center rounded-full border border-white/15 bg-background/70 backdrop-blur active:scale-90 hover:border-accent hover:text-accent transition"
                aria-label="Chiudi"
              >
                <X size={20} />
              </button>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="hidden md:grid absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 place-items-center rounded-full border border-white/15 bg-surface/60 backdrop-blur hover:border-accent hover:text-accent transition z-10"
              aria-label="Precedente"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="hidden md:grid absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 place-items-center rounded-full border border-white/15 bg-surface/60 backdrop-blur hover:border-accent hover:text-accent transition z-10"
              aria-label="Successivo"
            >
              <ChevronRight size={22} />
            </button>

            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={items[active].src}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full md:w-auto md:h-auto md:max-w-[min(1100px,90vw)] md:max-h-[80vh] touch-pan-y"
                  onClick={(e) => e.stopPropagation()}
                  drag
                  dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                  dragElastic={0.25}
                  onDragEnd={onDragEnd}
                  style={{
                    aspectRatio: `${items[active].width} / ${items[active].height}`,
                  }}
                >
                  <Image
                    src={items[active].src}
                    alt={items[active].title}
                    fill
                    sizes="100vw"
                    priority
                    quality={92}
                    className="object-contain select-none pointer-events-none md:rounded-xl"
                    draggable={false}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              className="md:hidden absolute bottom-0 inset-x-0 px-5 pt-6 pb-5 bg-gradient-to-t from-background via-background/85 to-transparent pointer-events-none z-10"
              style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
            >
              <motion.div
                key={`cap-${active}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-auto"
              >
                <div className="font-display text-xl leading-tight">
                  {items[active].title}
                </div>
                <p className="text-foreground/65 text-xs mt-1 leading-relaxed">
                  {items[active].description}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex gap-1">
                    {items.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 rounded-full transition-all ${
                          i === active ? "w-6 bg-accent" : "w-1.5 bg-foreground/25"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-foreground/40 text-[9px] tracking-[0.3em] uppercase">
                    scorri →
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="hidden md:block absolute bottom-8 inset-x-0 text-center pointer-events-none">
              <div className="font-display text-2xl">{items[active].title}</div>
              <p className="text-foreground/60 mt-1 text-sm">
                {items[active].description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
