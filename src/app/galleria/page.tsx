import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Galleria · Wonder Wood Lab",
  description: "Una selezione di tavoli realizzati a mano da Wonder Wood Lab.",
};

export default function Galleria() {
  return (
    <>
      <section className="relative pt-28 sm:pt-44 pb-8 sm:pb-16 px-5 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Galleria"
            title={
              <>
                Ogni pezzo,
                <br />
                <span className="italic text-accent">un'unica firma.</span>
              </>
            }
            description="Una piccola selezione dei progetti realizzati. Clicca per vedere ciascun tavolo in dettaglio."
          />
        </div>
      </section>

      <section className="px-5 sm:px-6 lg:px-10 pb-12 sm:pb-20">
        <div className="max-w-7xl mx-auto">
          <GalleryGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
