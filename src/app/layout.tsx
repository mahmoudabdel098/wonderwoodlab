import type { Metadata } from "next";
import { Geist, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { MobileActionBar } from "@/components/MobileActionBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wonderwoodlab.it";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Wonder Wood Lab — Tavoli artigianali in legno e resina su misura",
    template: "%s · Wonder Wood Lab",
  },
  description:
    "Tavoli unici realizzati a mano in legno massello e resina epossidica. Produzione artigianale a Cisterna di Latina, spedizione in tutta Italia.",
  keywords: [
    "tavoli artigianali",
    "legno e resina",
    "tavoli su misura",
    "resina epossidica",
    "Cisterna di Latina",
    "Wonder Wood Lab",
  ],
  applicationName: "Wonder Wood Lab",
  authors: [{ name: "Wonder Wood Lab" }],
  creator: "Wonder Wood Lab",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Wonder Wood Lab — Tavoli artigianali in legno e resina",
    description:
      "Tavoli unici in legno massello e resina epossidica, modellati a mano. Atelier a Cisterna di Latina, spedizione in tutta Italia.",
    url: "/",
    siteName: "Wonder Wood Lab",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wonder Wood Lab — Tavoli artigianali in legno e resina",
    description:
      "Tavoli unici in legno massello e resina epossidica, modellati a mano.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFab />
        <MobileActionBar />
      </body>
    </html>
  );
}
