import Image from "next/image";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    n: "01",
    title: "Conversazione",
    text: "Ci raccontate l'ambiente, la luce, lo stile di vita. Da qui parte tutto.",
  },
  {
    n: "02",
    title: "Disegno",
    text: "Schizzi, rendering e selezione del legno. Quando il progetto vi convince, partiamo.",
  },
  {
    n: "03",
    title: "Mano",
    text: "Taglio, colata di resina, levigatura, finitura. Settimane di lavoro nel nostro laboratorio.",
  },
  {
    n: "04",
    title: "Consegna",
    text: "Spedizione assicurata in tutta Italia. Montaggio e assistenza dedicata su Latina e Roma.",
  },
];

export function ProcessSection() {
  return (
    <section className="relative py-14 sm:py-32 px-5 sm:px-6 lg:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid gap-8 sm:gap-16 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="relative">
            {/* Cornice decorativa solo desktop */}
            <div className="hidden lg:block absolute -inset-5 rounded-3xl border border-accent/20 -z-10 translate-x-5 translate-y-5" />
            <div className="relative aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden">
              <Image
                src="/images/tavolo-3.jpg"
                alt="Lavorazione del legno in laboratorio"
                fill
                sizes="(min-width:1024px) 45vw, 95vw"
                className="object-cover"
              />
              <div className="absolute top-3 left-3 sm:top-5 sm:left-5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-background/70 backdrop-blur-md border border-white/10 text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-accent">
                In laboratorio
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Il processo"
            title={
              <>
                Quattro tappe,
                <br />
                <span className="italic text-accent">zero scorciatoie.</span>
              </>
            }
            description="Costruire un tavolo su misura non è un acquisto: è un percorso. Ecco come funziona."
          />

          <div className="mt-6 sm:mt-12 space-y-1 sm:space-y-2">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="flex gap-4 sm:gap-6 py-3.5 sm:py-5 border-b border-white/5 last:border-0">
                  <div className="font-display text-2xl sm:text-3xl text-accent w-10 sm:w-14 shrink-0">
                    {s.n}
                  </div>
                  <div>
                    <h4 className="font-display text-lg sm:text-xl mb-1">
                      {s.title}
                    </h4>
                    <p className="text-foreground/65 text-sm sm:text-base leading-relaxed">
                      {s.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
