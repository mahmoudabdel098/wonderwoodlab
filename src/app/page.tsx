import { Hero } from "@/components/Hero";
import { ValuesSection } from "@/components/ValuesSection";
import { GalleryPreview } from "@/components/GalleryPreview";
import { ProcessSection } from "@/components/ProcessSection";
import { CTASection } from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <ValuesSection />
      <GalleryPreview />
      <ProcessSection />
      <CTASection />
    </>
  );
}
