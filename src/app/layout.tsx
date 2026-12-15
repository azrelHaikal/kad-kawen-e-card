import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Great_Vibes,
  Amiri,
  Cinzel,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-amiri",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kad-kawen-e-card.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Walimatulurus Ahmad & Izzah | 12.06.2027 (Demo)",
  description:
    "Digital Wedding E-Card Showcase — Walimatulurus Ahmad Daniel & Nurul Izzah, 12 Jun 2027 di Glasshouse Taman Botani, Putrajaya. Built by ThisGuySolve.",
  authors: [{ name: "ThisGuySolve", url: "https://thisguysolve.com" }],
  creator: "ThisGuySolve",
  openGraph: {
    title: "Walimatulurus Ahmad & Izzah | 12.06.2027",
    description: "Undangan Majlis Perkahwinan Ahmad & Izzah di Glasshouse Taman Botani, Putrajaya (Public Demo)",
    url: siteUrl,
    siteName: "Walimatulurus Ahmad & Izzah • ThisGuySolve Demo",
    images: [
      {
        url: "/images/couple-pelamin.webp",
        width: 1200,
        height: 630,
        alt: "Walimatulurus Ahmad & Izzah",
      },
    ],
    locale: "ms_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Walimatulurus Ahmad & Izzah | 12.06.2027",
    description: "Undangan Majlis Perkahwinan Ahmad & Izzah di Glasshouse Taman Botani, Putrajaya (Public Demo)",
    images: ["/images/couple-pelamin.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ms"
      className={`${cormorant.variable} ${plusJakarta.variable} ${greatVibes.variable} ${amiri.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F2EB] text-[#2C3322]">
        {children}
      </body>
    </html>
  );
}
