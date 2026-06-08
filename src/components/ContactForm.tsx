"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    accept: false,
  });

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.accept) return;
    const body = encodeURIComponent(
      `Nome: ${form.name}\nEmail: ${form.email}\nTelefono: ${form.phone}\n\n${form.message}`
    );
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      "Richiesta di preventivo — Wonder Wood Lab"
    )}&body=${body}`;
    setSent(true);
  }

  const field =
    "w-full bg-surface border border-white/10 rounded-xl px-4 py-3.5 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-accent transition";

  return (
    <form
      onSubmit={onSubmit}
      className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-surface/60 border border-white/5 space-y-4 sm:space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <input
          required
          placeholder="Il tuo nome"
          className={field}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          required
          type="email"
          placeholder="Email"
          className={field}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>
      <input
        placeholder="Telefono (opzionale)"
        className={field}
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <textarea
        required
        rows={5}
        placeholder="Raccontaci il tuo progetto: ambiente, stile, dimensioni indicative…"
        className={field + " resize-none"}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />
      <label className="flex items-start gap-3 text-sm text-foreground/65 cursor-pointer">
        <input
          type="checkbox"
          checked={form.accept}
          onChange={(e) => setForm({ ...form, accept: e.target.checked })}
          className="mt-1 accent-accent"
        />
        <span>
          Accetto le condizioni di utilizzo del sito e l'informativa sul
          trattamento dei dati.
        </span>
      </label>
      <button
        type="submit"
        disabled={!form.accept}
        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-accent text-background font-medium hover:bg-accent-warm disabled:opacity-40 disabled:cursor-not-allowed transition"
      >
        {sent ? (
          <>
            <Check size={18} /> Inviata
          </>
        ) : (
          <>
            <Send size={18} /> Invia richiesta
          </>
        )}
      </button>
    </form>
  );
}
