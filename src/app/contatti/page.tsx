import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contatti · Wonder Wood Lab",
  description:
    "Raccontaci il tuo progetto. Wonder Wood Lab — Cisterna di Latina.",
};

export default function Contatti() {
  return (
    <section className="relative pt-28 sm:pt-44 pb-16 sm:pb-32 px-5 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Contatti"
          title={
            <>
              Parliamone.
              <br />
              <span className="italic text-accent">Senza impegno.</span>
            </>
          }
          description="Scrivici dal modulo qui sotto, chiamaci o passa in laboratorio. Ti rispondiamo entro 24 ore lavorative."
        />

        <div className="mt-8 sm:mt-20 grid gap-8 sm:gap-16 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2 space-y-8">
            <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-white/5 space-y-5 sm:space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent grid place-items-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-foreground/50">
                    Telefono
                  </div>
                  <a
                    href={site.phoneHref}
                    className="font-display text-xl hover:text-accent"
                  >
                    {site.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent grid place-items-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-foreground/50">
                    Email
                  </div>
                  <a
                    href={`mailto:${site.email}`}
                    className="font-display text-xl hover:text-accent break-all"
                  >
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent grid place-items-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-foreground/50">
                    Laboratorio
                  </div>
                  <div className="font-display text-lg sm:text-xl">{site.address}</div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 flex gap-3">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 grid place-items-center rounded-full border border-white/10 hover:border-accent hover:text-accent transition"
                >
                  <InstagramIcon />
                </a>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-11 h-11 grid place-items-center rounded-full border border-white/10 hover:border-accent hover:text-accent transition"
                >
                  <FacebookIcon />
                </a>
              </div>
            </div>

            <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/5">
              <iframe
                src="https://www.google.com/maps?q=Corso+della+Repubblica+412,+Cisterna+di+Latina&output=embed"
                className="absolute inset-0 w-full h-full grayscale-[40%] contrast-110"
                loading="lazy"
                title="Mappa laboratorio Wonder Wood Lab"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
