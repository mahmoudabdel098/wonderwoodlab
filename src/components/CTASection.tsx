import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CTASection() {
  return (
    <section className="relative py-14 sm:py-32 px-5 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl isolate min-h-[380px] sm:min-h-[480px] md:min-h-[560px]">
            <Image
              src="/images/tavolo-1.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[80%_center] -z-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/65 to-background md:bg-gradient-to-r md:from-background md:via-background/90 md:to-background/40 -z-10" />
            <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-background/60 to-transparent -z-10" />
            <div className="grain" />

            <div className="px-6 py-10 sm:px-8 sm:py-20 md:px-16 md:py-28 max-w-2xl">
              <div className="text-accent text-[10px] sm:text-xs tracking-[0.3em] uppercase mb-4 sm:mb-5">
                Iniziamo
              </div>
              <h3 className="font-display text-3xl sm:text-4xl md:text-6xl leading-[1.05]">
                Hai un'idea?
                <br />
                <span className="italic text-accent">Diamole legno.</span>
              </h3>
              <p className="mt-5 sm:mt-6 text-foreground/75 text-base sm:text-lg">
                Raccontaci il tuo spazio. Ti risponderemo con un'idea
                progettuale e un preventivo, senza impegno.
              </p>
              <Link
                href="/contatti"
                className="mt-8 sm:mt-10 inline-flex items-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 rounded-full bg-accent text-background font-medium active:scale-[0.98] hover:bg-accent-warm transition glow-accent"
              >
                Richiedi un preventivo
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
