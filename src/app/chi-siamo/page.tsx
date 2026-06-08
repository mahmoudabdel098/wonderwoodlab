import Image from "next/image";
import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studio · Wonder Wood Lab",
  description:
    "Wonder Wood Lab è l'atelier di Fabio Martella: tavoli artigianali in legno e resina, nati a Cisterna di Latina.",
};

export default function ChiSiamo() {
  return (
    <>
      <section className="relative pt-28 sm:pt-44 pb-10 sm:pb-20 px-5 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Studio"
            title={
              <>
                Una bottega.
                <br />
                <span className="italic text-accent">Una visione.</span>
              </>
            }
            description="Wonder Wood Lab nasce dall'incontro tra falegnameria tradizionale e design contemporaneo. Un laboratorio in cui il legno è materia viva e la resina è gesto, non effetto."
          />
        </div>
      </section>

      <section className="relative px-5 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid gap-10 sm:gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative">
              {/* Cornice decorativa solo desktop */}
              <div className="hidden lg:block absolute -inset-4 rounded-[2rem] border border-accent/15 -z-10 -translate-x-3 -translate-y-3" />
              <div className="relative aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden">
                <Image
                  src="/images/tavolo-2.jpg"
                  alt="Dettaglio di lavorazione"
                  fill
                  sizes="(min-width:1024px) 50vw, 95vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
          <div className="space-y-8">
            <Reveal>
              <div className="text-accent text-xs tracking-[0.3em] uppercase">
                Il fondatore
              </div>
              <h3 className="font-display text-3xl md:text-5xl mt-3">
                {site.founder}
              </h3>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-foreground/75 text-lg leading-relaxed">
                Cresciuto tra trucioli e finiture, Fabio ha trasformato la
                passione per il legno in un laboratorio in cui ogni tavolo è
                una piccola storia. La filosofia è semplice: niente serie,
                niente catalogo. Ogni pezzo nasce dal dialogo con chi lo
                vivrà.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-foreground/75 text-lg leading-relaxed">
                Il tavolo è il cuore degli ambienti che abitiamo: il posto in
                cui ci si ritrova, si parla, si condivide. Per questo
                merita materia vera, mani esperte e tempo.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-14 sm:py-32 px-5 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid gap-3 sm:gap-10 grid-cols-3">
          {[
            { k: "100%", v: "Lavorazione manuale" },
            { k: "Italia", v: "Spedizioni in tutto il paese" },
            { k: "Su misura", v: "Ogni progetto è un pezzo unico" },
          ].map((s, i) => (
            <Reveal key={s.k} delay={i * 0.08}>
              <div className="p-4 sm:p-10 rounded-xl sm:rounded-2xl bg-surface border border-white/5 text-center h-full">
                <div className="font-display text-2xl sm:text-5xl text-accent">
                  {s.k}
                </div>
                <div className="mt-1.5 sm:mt-3 text-foreground/70 text-[11px] sm:text-base leading-tight">
                  {s.v}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
