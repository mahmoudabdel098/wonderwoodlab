import { Hammer, Leaf, Ruler } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const values = [
  {
    icon: Leaf,
    title: "Materia viva",
    text: "Legni masselli pregiati selezionati uno a uno, resine epossidiche certificate. Niente compromessi.",
  },
  {
    icon: Hammer,
    title: "Mano d'opera reale",
    text: "Ogni curva, ogni colata, ogni levigatura nasce in laboratorio. Senza macchine seriali.",
  },
  {
    icon: Ruler,
    title: "Costruito per te",
    text: "Forma, dimensione, finitura, vena di colore. Il tavolo si adatta allo spazio, mai il contrario.",
  },
];

export function ValuesSection() {
  return (
    <section className="relative py-14 sm:py-32 px-5 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Tre principi"
          title={
            <>
              Falegnameria che <span className="italic text-accent">respira</span>,
              design che dura.
            </>
          }
          description="Wonder Wood Lab nasce dall'idea che un tavolo sia il punto di incontro di una casa. Per questo lo trattiamo come opera, non come prodotto."
        />

        <div className="mt-10 sm:mt-20 grid gap-3 sm:gap-8 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="group h-full p-5 sm:p-8 rounded-2xl bg-surface border border-white/5 active:border-accent/40 hover:border-accent/40 transition-colors">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-accent/10 text-accent grid place-items-center mb-3 sm:mb-6 group-hover:bg-accent group-hover:text-background transition-colors">
                  <v.icon size={18} className="sm:hidden" />
                  <v.icon size={20} className="hidden sm:block" />
                </div>
                <h3 className="font-display text-lg sm:text-2xl mb-1.5 sm:mb-3">
                  {v.title}
                </h3>
                <p className="text-foreground/65 leading-relaxed text-sm sm:text-base">
                  {v.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
