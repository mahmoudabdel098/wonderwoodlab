"use client";

import Link from "next/link";
import { Phone, MessageCircle, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // Mostra dopo 200px e si nasconde quando scrolli verso l'alto velocemente in cima
      setVisible(y > 200);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 transition-all duration-500 pointer-events-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-3 mb-3 pointer-events-auto">
        <div className="grid grid-cols-3 gap-2 p-2 rounded-2xl bg-background/85 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/40">
          <a
            href={site.phoneHref}
            className="flex flex-col items-center justify-center gap-1 py-3 rounded-xl bg-surface active:bg-surface-2 active:scale-95 transition-all"
          >
            <Phone size={20} className="text-accent" />
            <span className="text-[11px] font-medium">Chiama</span>
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-3 rounded-xl bg-[#25D366] text-white active:scale-95 transition-all"
          >
            <MessageCircle size={20} />
            <span className="text-[11px] font-medium">WhatsApp</span>
          </a>
          <Link
            href="/contatti"
            className="flex flex-col items-center justify-center gap-1 py-3 rounded-xl bg-accent text-background active:scale-95 transition-all"
          >
            <Sparkles size={20} />
            <span className="text-[11px] font-medium">Preventivo</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
