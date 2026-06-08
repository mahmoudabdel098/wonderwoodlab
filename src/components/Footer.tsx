import Link from "next/link";
import { Mail, Phone, MapPin, AlertTriangle } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "./BrandIcons";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-surface mt-20 sm:mt-32 pb-24 md:pb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-20 grid gap-10 sm:gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-3xl">
            Wonder Wood <span className="text-accent">Lab</span>
          </div>
          <p className="mt-4 text-foreground/60 max-w-md leading-relaxed">
            Atelier artigianale di tavoli in legno massello e resina
            epossidica. Ogni pezzo nasce su misura, a Cisterna di Latina.
          </p>
          <div className="flex gap-3 mt-6">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 grid place-items-center rounded-full border border-white/10 hover:border-accent hover:text-accent transition"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 grid place-items-center rounded-full border border-white/10 hover:border-accent hover:text-accent transition"
              aria-label="Facebook"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest text-accent mb-5">
            Naviga
          </h4>
          <ul className="space-y-3 text-foreground/70">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest text-accent mb-5">
            Contatti
          </h4>
          <ul className="space-y-4 text-foreground/70 text-sm leading-relaxed">
            <li className="flex gap-3">
              <MapPin size={16} className="mt-1 shrink-0 text-accent" />
              <span>{site.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="mt-1 shrink-0 text-accent" />
              <a href={site.phoneHref} className="hover:text-accent">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="mt-1 shrink-0 text-accent" />
              <a href={`mailto:${site.email}`} className="hover:text-accent break-all">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-accent/20 bg-accent/[0.04]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-4 sm:py-5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-foreground/70">
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent/15 text-accent grid place-items-center shrink-0">
            <AlertTriangle size={14} />
          </span>
          <p className="leading-relaxed">
            <span className="font-medium text-accent">Versione demo.</span>{" "}
            Questo sito è una <strong>demo non ufficiale</strong> realizzata a
            scopo dimostrativo. I contenuti, le immagini e le informazioni
            mostrate non rappresentano un servizio attivo e non vanno
            considerati come comunicazione commerciale.
          </p>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-5 sm:py-6 flex flex-col md:flex-row justify-between gap-2 sm:gap-3 text-xs text-foreground/40">
          <span>
            © {new Date().getFullYear()} {site.name} — P.IVA {site.vat}
          </span>
          <span>
            Fatto a mano a Cisterna di Latina · Spedizione in tutta Italia
          </span>
        </div>
      </div>
    </footer>
  );
}
