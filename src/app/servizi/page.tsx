import type { Metadata } from "next";
import Image from "next/image";
import { Hammer, Truck, PencilRuler, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Servizi · Wonder Wood Lab",
  description:
    "Produzione su misura, vendita e spedizione in tutta Italia di tavoli in legno e resina epossidica.",
};

const services = [
  {
    icon: PencilRuler,
    title: "Progettazione su misura",
    text: "Disegniamo il tavolo a partire dal tuo ambiente: dimensioni, forma, finiture, vena di resina. Ti consegniamo render e proposta materiali prima di partire.",
    image: "/images/tavolo-1.jpg",
  },
  {
    icon: Hammer,
    title: "Produzione artigianale",
    text: "Selezione del legno massello, colata della resina epossidica certificata, levigatura e finitura a mano. Settimane di lavoro nel nostro laboratorio.",
    image: "/images/tavolo-3.jpg",
  },
  {
    icon: Truck,
    title: "Vendita e spedizione",
    text: "Tavoli già pronti oppure realizzati apposta per te. Spedizione assicurata in tutta Italia, con attenzione speciale a Latina e Roma.",
    image: "/images/tavolo-2.jpg",
  },
  {
    icon: ShieldCheck,
    title: "Assistenza dedicata",
    text: "Restiamo al tuo fianco anche dopo la consegna: cura della finitura, piccoli ritocchi, consigli per la manutenzione del legno e della resina.",
    image: "/images/tavolo-4.jpg",
  },
];

export default function Servizi() {
  return (
    <>
      <section className="relative pt-28 sm:pt-44 pb-10 sm:pb-20 px-5 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Servizi"
            title={
              <>
                Dal primo schizzo
                <br />
                <span className="italic text-accent">alla consegna in casa.</span>
              </>
            }
            description="Un percorso completo per chi cerca un tavolo che non somigli a nessun altro. Pensiamo, costruiamo, consegniamo, accompagniamo."
          />
        </div>
      </section>

      <section className="px-5 sm:px-6 lg:px-10 pb-12 sm:pb-20">
        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-24">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <div
                className={`grid gap-6 sm:gap-12 lg:grid-cols-2 lg:items-center ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative group">
                  <div className="hidden lg:block absolute -inset-2 rounded-3xl bg-accent/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
                  <div className="relative aspect-[4/5] md:aspect-[4/4.5] rounded-2xl sm:rounded-3xl overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(min-width:1024px) 50vw, 95vw"
                      className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 sm:top-5 sm:left-5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-background/70 backdrop-blur-md border border-white/10 text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-accent">
                      0{i + 1} / {services.length}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent/10 text-accent grid place-items-center mb-4 sm:mb-6">
                    <s.icon size={22} className="sm:hidden" />
                    <s.icon size={26} className="hidden sm:block" />
                  </div>
                  <div className="text-accent text-[10px] sm:text-xs tracking-[0.3em] uppercase mb-2 sm:mb-3">
                    0{i + 1}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl md:text-5xl leading-[1.05]">
                    {s.title}
                  </h3>
                  <p className="mt-4 sm:mt-6 text-foreground/70 text-base sm:text-lg leading-relaxed">
                    {s.text}
                  </p>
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
