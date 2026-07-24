import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Yesteryear, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { barInfo, getFullAddress } from "@/lib/bar-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic", "normal"],
});

const marquee = Yesteryear({
  variable: "--font-marquee",
  subsets: ["latin"],
  weight: "400",
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: `${barInfo.name} — ${barInfo.tagline}`,
  description: `${barInfo.description} Adresse : ${getFullAddress()}. Réservez votre anniversaire, consultez la carte et retrouvez toutes les infos pratiques.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${marquee.variable} ${bebas.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink text-mist">
        <div className="grain-overlay" aria-hidden />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
