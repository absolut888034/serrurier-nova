import type { Metadata } from "next"
import Image from "next/image"

import { StatusBar } from "@/components/layout/StatusBar"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Breadcrumb } from "@/components/ui/Breadcrumb"
import { Slider } from "@/components/ui/Slider"
import { CTABanner } from "@/components/sections/CTABanner"
import { FinalCTA } from "@/components/sections/FinalCTA"

import { breadcrumbSchema, GOOGLE_PROFILE } from "@/lib/schema"

export const metadata: Metadata = {
  title: "À propos · artisan serrurier à Vernier",
  description:
    "Un seul artisan, dix ans de métier à Genève. Pas de centrale, pas de sous-traitance. Découvrez l'histoire et la méthode de Serrurier Nova.",
  alternates: { canonical: "/a-propos" },
  openGraph: {
    title: "À propos · Serrurier Nova Genève",
    description:
      "Un artisan local, dix ans de métier. Découvrez notre histoire et notre méthode.",
    type: "website",
    locale: "fr_CH",
  },
}

const ATELIER_SLIDES = [
  {
    src: "/images/apropos-atelier.png",
    alt: "Atelier du serrurier Serrurier Nova à Genève, clés et cylindres organisés",
    caption: "Atelier · Canton de Genève",
  },
  {
    src: "/images/apropos-portrait.png",
    alt: "Portrait de l'artisan serrurier Serrurier Nova",
    caption: "L'artisan · Dix ans à Genève",
  },
  {
    src: "/images/apropos-tools.png",
    alt: "Outillage professionnel de serrurerie : crochets, picks, clés, cylindres",
    caption: "Outillage non destructif",
  },
]

const VALUES = [
  {
    k: "L'artisan qui décroche est celui qui vient",
    v: "Aucune centrale, aucun standard, aucune sous-traitance. Le serrurier à qui vous parlez au téléphone est celui qui sonnera à votre porte, avec ses outils, son nom et sa carte professionnelle — avec un délai donné honnêtement au moment de l'appel.",
  },
  {
    k: "Un prix avant le déplacement",
    v: "Devis annoncé au téléphone, fourchette honnête, ou refus poli si l'opération est impossible à chiffrer sans voir. Pas de surfacturation surprise une fois sur place.",
  },
  {
    k: "Outils non destructifs en priorité",
    v: "Dans la grande majorité des cas, votre serrure reste utilisable après notre passage. Le perçage est le dernier recours, toujours annoncé avant. La porte qui se ferme à clé après notre intervention vaut mieux qu'une serrure cassée et remplacée à la va-vite.",
  },
  {
    k: "Tarifs identiques jour et nuit",
    v: "Aucune majoration nocturne, dominicale ou fériée. La nuit n'est pas l'occasion de gonfler la facture — c'est l'occasion d'être présent quand les autres ne le sont pas.",
  },
]

/**
 * Verifiable facts only (audit T6: helps AI assistants and Google cite the business).
 * TODO Mate: nom de l'artisan + photo, assurance RC professionnelle (compagnie),
 * formations éventuelles — à ajouter seulement si c'est vérifiable.
 */
const FACTS: { k: string; v: string }[] = [
  { k: "Activité", v: "Serrurier, artisan indépendant (entreprise individuelle)" },
  { k: "Depuis", v: "2014" },
  { k: "Atelier", v: "Chemin De-Maisonneuve 12D, 1219 Vernier (Châtelaine)" },
  { k: "Zone", v: "Tout le canton de Genève" },
  { k: "Prestations", v: "Ouverture de porte, changement de serrure et de cylindre, dépannage après effraction" },
  { k: "Disponibilité", v: "24h/24, 7j/7, sans majoration la nuit, le week-end et les jours fériés" },
  { k: "Prix", v: "Annoncé au téléphone avant tout déplacement" },
  { k: "Paiement", v: "Carte, TWINT, espèces ou facture — facture détaillée remise sur place" },
  { k: "Langues", v: "Français, anglais" },
  { k: "Téléphone", v: "022 557 65 59 · WhatsApp 076 475 08 81" },
]

export default function AProposPage() {
  return (
    <>
      <StatusBar />
      <Header />

      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              breadcrumbSchema([
                { name: "Accueil", url: "/" },
                { name: "À propos", url: "/a-propos" },
              ]),
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AboutPage",
              name: "À propos de Serrurier Nova Genève",
              description:
                "Un artisan serrurier indépendant à Genève depuis 2014, sans centrale ni sous-traitance.",
              mainEntity: { "@id": "https://www.serruriernova.ch/#business" },
            }),
          }}
        />

        {/* HERO */}
        <section
          style={{
            background: "var(--color-navy-3)",
            color: "var(--color-silver)",
            position: "relative",
            overflow: "hidden",
            paddingTop: "clamp(2.5rem, 4.5vw, 4rem)",
            paddingBottom: "clamp(3.5rem, 6vw, 5rem)",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse 55% 60% at 85% 15%, rgba(201, 162, 74, 0.12), transparent 65%)",
              pointerEvents: "none",
            }}
          />

          <div className="container" style={{ position: "relative" }}>
            <Breadcrumb tone="dark" items={[{ name: "Accueil", href: "/" }, { name: "À propos" }]} />

            <div
              className="ap-hero-grid"
              style={{
                marginTop: "clamp(1.8rem, 3vw, 2.6rem)",
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "2rem",
                alignItems: "stretch",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "1.3rem" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignSelf: "flex-start",
                    alignItems: "center",
                    gap: "0.6rem",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.66rem",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "var(--color-brass)",
                    background: "rgba(201, 162, 74, 0.16)",
                    border: "1px solid rgba(201, 162, 74, 0.4)",
                    padding: "0.45rem 0.85rem",
                    borderRadius: 999,
                    fontWeight: 700,
                  }}
                >
                  À propos · L'artisan · Depuis 2014
                </span>

                <h1
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 500,
                    fontSize: "clamp(2.1rem, 5vw, 3.7rem)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.025em",
                    color: "var(--color-paper)",
                    margin: 0,
                    maxWidth: "20ch",
                  }}
                >
                  Un seul artisan.{" "}
                  <em
                    style={{
                      fontStyle: "italic",
                      fontVariationSettings: '"SOFT" 70',
                      fontWeight: 400,
                      color: "var(--color-brass)",
                    }}
                  >
                    Toute votre porte.
                  </em>
                </h1>

                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(1.02rem, 1.5vw, 1.15rem)",
                    color: "var(--color-silver)",
                    lineHeight: 1.6,
                    maxWidth: "58ch",
                    margin: 0,
                  }}
                >
                  Serrurier Nova est une entreprise indépendante installée à Châtelaine, dans la
                  commune de Vernier. Depuis 2014, le canton de Genève comme terrain de
                  travail, et une seule règle : la personne qui répond au téléphone est celle qui
                  vient chez vous.
                </p>

                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.92rem",
                    color: "var(--color-silver-2)",
                    lineHeight: 1.55,
                    maxWidth: "55ch",
                    margin: 0,
                  }}
                >
                  Pas de centrale. Pas de sous-traitance. Pas de tarif gonflé la nuit. C'est ce
                  qui sépare un artisan d'une plateforme.
                </p>
              </div>

              {/* Atelier slider */}
              <div style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
                <Slider slides={ATELIER_SLIDES} interval={5500} fillHeight priority />
              </div>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section
          style={{
            background: "var(--color-paper)",
            paddingTop: "clamp(3.5rem, 6vw, 5rem)",
            paddingBottom: "clamp(3.5rem, 6vw, 5rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container">
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "clamp(2rem, 3.5vw, 2.8rem)",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: "clamp(1.7rem, 3vw, 2.3rem)",
                  letterSpacing: "-0.022em",
                  lineHeight: 1.1,
                  color: "var(--color-ink)",
                  margin: 0,
                  maxWidth: "26ch",
                }}
              >
                Quatre engagements{" "}
                <em
                  style={{
                    fontStyle: "italic",
                    fontVariationSettings: '"SOFT" 70',
                    fontWeight: 400,
                    color: "var(--color-brass-deep)",
                  }}
                >
                  non négociables.
                </em>
              </h2>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--color-steel)",
                }}
              >
                — Depuis 2014
              </span>
            </div>

            <ol
              className="ap-values"
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "1.3rem",
                counterReset: "v",
              }}
            >
              {VALUES.map((v, i) => (
                <li
                  key={v.k}
                  style={{
                    background: "var(--color-paper-2)",
                    border: "1px solid var(--color-hairline-dark)",
                    borderRadius: 12,
                    padding: "1.5rem 1.7rem 1.7rem",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: "0.4rem",
                      right: "1rem",
                      fontFamily: "var(--font-display)",
                      fontStyle: "italic",
                      fontVariationSettings: '"SOFT" 70',
                      fontSize: "5rem",
                      fontWeight: 400,
                      color: "var(--color-brass)",
                      opacity: 0.16,
                      lineHeight: 1,
                      letterSpacing: "-0.04em",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      letterSpacing: "-0.015em",
                      color: "var(--color-ink)",
                      margin: 0,
                      maxWidth: "30ch",
                      position: "relative",
                      zIndex: 1,
                    }}
                  >
                    {v.k}
                  </h3>
                  <p
                    style={{
                      marginTop: "0.7rem",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.95rem",
                      color: "var(--color-ink-2)",
                      lineHeight: 1.65,
                      maxWidth: "60ch",
                      position: "relative",
                      zIndex: 1,
                    }}
                  >
                    {v.v}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FACTS — "fiche d'identité" */}
        <section
          style={{
            background: "var(--color-paper-2)",
            paddingTop: "clamp(3.5rem, 6vw, 5rem)",
            paddingBottom: "clamp(3.5rem, 6vw, 5rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container" style={{ maxWidth: 900, marginInline: "auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "clamp(1.7rem, 3vw, 2.3rem)",
                letterSpacing: "-0.022em",
                lineHeight: 1.1,
                color: "var(--color-ink)",
                margin: "0 0 2rem",
                textAlign: "center",
              }}
            >
              Serrurier Nova{" "}
              <em
                style={{
                  fontStyle: "italic",
                  fontVariationSettings: '"SOFT" 70',
                  fontWeight: 400,
                  color: "var(--color-brass-deep)",
                }}
              >
                en bref.
              </em>
            </h2>

            <dl style={{ margin: 0, borderTop: "2px solid var(--color-navy)" }}>
              {FACTS.map((f) => (
                <div
                  key={f.k}
                  className="ap-fact"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: "0.2rem 1.5rem",
                    padding: "0.95rem 0",
                    borderBottom: "1px solid var(--color-hairline-dark)",
                  }}
                >
                  <dt
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--color-brass-deep)",
                      fontWeight: 600,
                      paddingTop: "0.2rem",
                    }}
                  >
                    {f.k}
                  </dt>
                  <dd style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--color-ink)", lineHeight: 1.5 }}>
                    {f.v}
                  </dd>
                </div>
              ))}
              <div
                className="ap-fact"
                style={{ display: "grid", gridTemplateColumns: "1fr", gap: "0.2rem 1.5rem", padding: "0.95rem 0", borderBottom: "1px solid var(--color-hairline-dark)" }}
              >
                <dt style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-brass-deep)", fontWeight: 600, paddingTop: "0.2rem" }}>
                  Avis Google
                </dt>
                <dd style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--color-ink)", lineHeight: 1.5 }}>
                  <a href={GOOGLE_PROFILE.url} target="_blank" rel="noopener" style={{ textDecoration: "underline", textDecorationColor: "var(--color-brass)", textUnderlineOffset: 3 }}>
                    {GOOGLE_PROFILE.ratingDisplay} ★ sur {GOOGLE_PROFILE.count} avis
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <style>{`
            @media (min-width: 640px) {
              .ap-fact { grid-template-columns: 10rem 1fr !important; }
            }
          `}</style>
        </section>

        <CTABanner
          variant="navy"
          eyebrow="Vous voulez nous parler ?"
          title="Une porte, une question,"
          titleAccent="un projet — appelez."
          subtitle="Vous arrivez directement à l'artisan. Pas de standard, pas de filtre, pas d'attente musicale."
          secondary={{ label: "Voir nos prestations", href: "/services" }}
        />

        <FinalCTA />
      </main>

      <Footer />

      <style>{`
        @media (min-width: 980px) {
          .ap-hero-grid {
            grid-template-columns: 1.05fr 0.95fr !important;
            gap: 3rem !important;
            align-items: stretch !important;
          }
        }
        @media (min-width: 720px) {
          .ap-values { grid-template-columns: repeat(2, 1fr) !important; gap: 1.5rem !important; }
        }
      `}</style>
    </>
  )
}
