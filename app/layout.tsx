import type { Metadata } from "next"
import { Montserrat, Nunito_Sans, Spline_Sans_Mono } from "next/font/google"
import "./globals.css"
import "@/components/home/home.css"
import { localBusinessSchema, GOOGLE_PROFILE } from "@/lib/schema"
import { MobileCallBar } from "@/components/layout/MobileCallBar"

// Display (titres) : Nunito Sans 800 · Texte : Montserrat · Détails : Spline Sans Mono
const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["600", "700", "800", "900"],
  display: "swap",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

const splineMono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-spline-mono",
  weight: ["400", "500", "600"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.serruriernova.ch"),
  title: {
    default: `Serrurier Genève · 24h/24 · 7j/7 — Nova ★ ${GOOGLE_PROFILE.ratingDisplay}`,
    template: "%s | Serrurier Nova",
  },
  description: `Serrurier à Genève 24h/24 : devis gratuit, prix annoncé avant le déplacement, sans majoration la nuit. Artisan local à Vernier, ${GOOGLE_PROFILE.count} avis Google, ★ ${GOOGLE_PROFILE.ratingDisplay}. ☎ 022 557 65 59`,
  keywords: [
    "serrurier Genève",
    "serrurier urgence Genève",
    "serrurier 24h/24",
    "ouverture de porte Genève",
    "changement de serrure Genève",
    "serrurier Carouge",
    "serrurier Meyrin",
    "serrurier Vernier",
    "locksmith Geneva",
    "dépannage serrurerie",
  ],
  authors: [{ name: "Serrurier Nova Genève" }],
  creator: "Serrurier Nova Genève",
  publisher: "Serrurier Nova Genève",
  openGraph: {
    type: "website",
    locale: "fr_CH",
    siteName: "Serrurier Nova Genève",
    title: "Serrurier Genève · 24h/24 · 7j/7",
    description:
      `Serrurier à Genève, 24h/24 et 7j/7 dans tout le canton. ★ ${GOOGLE_PROFILE.ratingDisplay} sur Google. Devis annoncé avant déplacement.`,
    images: [
      {
        url: "/images/og-serrurier-nova.jpg",
        width: 1200,
        height: 630,
        alt: "Serrurier Nova Genève — Joignable 24h/24",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Serrurier Genève · 24h/24 — Nova",
    description: `Serrurier joignable directement 24h/24 dans tout le canton. ★ ${GOOGLE_PROFILE.ratingDisplay} sur Google.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      "fr-CH": "/",
      "en": "/locksmith",
    },
  },
  category: "Locksmith",
  classification: "Local Business",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr-CH" className={`${nunito.variable} ${montserrat.variable} ${splineMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        {children}
        <MobileCallBar />
      </body>
    </html>
  )
}
