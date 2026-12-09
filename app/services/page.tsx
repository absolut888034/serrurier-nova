import type { Metadata } from "next"
import Link from "next/link"
import { StatusBar } from "@/components/layout/StatusBar"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { PageHero } from "@/components/v2/PageHero"
import { ServiceCard } from "@/components/ui/ServiceCard"
import { CTABanner } from "@/components/sections/CTABanner"
import { FinalCTA } from "@/components/sections/FinalCTA"
import { SERVICES } from "@/content/services"
import { breadcrumbSchema, serviceListSchema } from "@/lib/schema"

export const metadata: Metadata = {
  title: "Services de serrurerie à Genève",
  description:
    "Ouverture de porte, changement de serrure, dépannage après effraction. Un artisan indépendant, joignable 24h/24 dans tout le canton de Genève.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Tous nos services de serrurerie à Genève",
    description:
      "Trois prestations menées par un seul artisan indépendant, joignable directement 24h/24 et 7j/7 dans tout le canton.",
    type: "website",
    locale: "fr_CH",
  },
}

const PROCESS = [
  {
    k: "Appel",
    v: "Vous décrivez le problème. Réponse directe par l'artisan.",
  },
  {
    k: "Devis annoncé",
    v: "Engagement clair avant tout déplacement, jour comme nuit.",
  },
  {
    k: "Intervention",
    v: "Outils non destructifs en priorité. Toute pièce à remplacer est annoncée avant.",
  },
  {
    k: "Facture détaillée",
    v: "Reçu utilisable assurance et régie, remis sur place.",
  },
] as const

export default function ServicesPage() {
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
                { name: "Services", url: "/services" },
              ]),
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              serviceListSchema(
                SERVICES.map((s) => ({
                  name: s.title,
                  slug: s.slug,
                  description: s.description,
                })),
              ),
            ),
          }}
        />

        <PageHero
          breadcrumb={[{ name: "Accueil", href: "/" }, { name: "Services" }]}
          kicker="Services · 03 prestations · 24h/24"
          title={<>Tout ce qu&apos;un <span className="blk">serrurier de confiance</span> doit savoir faire.</>}
          lead="Trois prestations, un seul artisan. De l'urgence nocturne au dépannage après effraction, chaque intervention est menée du début à la fin par la même personne — celle qui décroche le téléphone."
          secondary={{ label: "Voir les tarifs", href: "/tarifs" }}
          image={{
            src: "/images/v2-remise-cles.jpg",
            alt: "Le serrurier remet les clés à une habitante, à la porte de son appartement à Genève",
            tag: "Devis gratuit",
            caption: "Un seul artisan, du début à la fin",
          }}
        />

        {/* SERVICES GRID */}
        <section
          style={{
            background: "var(--color-paper)",
            paddingTop: "clamp(3.5rem, 6vw, 5rem)",
            paddingBottom: "clamp(3rem, 5vw, 4.5rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container">
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: "1.5rem",
                flexWrap: "wrap",
                marginBottom: "clamp(1.8rem, 3vw, 2.5rem)",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: "clamp(1.55rem, 3vw, 2.3rem)",
                  letterSpacing: "-0.022em",
                  lineHeight: 1.1,
                  color: "var(--color-ink)",
                  margin: 0,
                  maxWidth: "30ch",
                }}
              >
                Choisissez votre{" "}
                <em
                  style={{
                    fontStyle: "normal",
                    fontVariationSettings: '"SOFT" 70',
                    fontWeight: 400,
                    color: "var(--color-brass-deep)",
                  }}
                >
                  prestation.
                </em>
              </h2>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--color-steel)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                — 03 prestations
              </span>
            </div>

            <ul
              className="svc-grid"
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "1.4rem",
              }}
            >
              {SERVICES.map((service, i) => (
                <li key={service.slug} style={{ display: "flex" }}>
                  <ServiceCard service={service} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* WHICH SERVICE? — short guide (audit: hub page too thin) */}
        <section
          style={{
            background: "var(--color-paper)",
            paddingTop: "clamp(3rem, 5vw, 4rem)",
            paddingBottom: "clamp(3rem, 5vw, 4rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container" style={{ maxWidth: 960, marginInline: "auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                letterSpacing: "-0.022em",
                lineHeight: 1.1,
                color: "var(--color-ink)",
                margin: "0 0 1.4rem",
              }}
            >
              Quelle prestation{" "}
              <em style={{ fontStyle: "normal", fontVariationSettings: '"SOFT" 70', fontWeight: 400, color: "var(--color-brass-deep)" }}>
                pour votre situation ?
              </em>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.6rem" }}>
              {[
                {
                  h: "Vous êtes à la porte de chez vous",
                  p: "Porte claquée, clés oubliées à l'intérieur, clé cassée dans la serrure, serrure qui ne tourne plus : c'est une ouverture de porte. Nous commençons toujours par les techniques qui préservent la serrure. Si vos clés sont perdues plutôt qu'oubliées, nous vous proposerons ensuite de changer le cylindre.",
                  href: "/services/ouverture-de-porte",
                  label: "Ouverture de porte",
                },
                {
                  h: "Vous voulez reprendre la main sur vos clés",
                  p: "Emménagement, clés perdues, colocation qui se termine, serrure ancienne ou poignée usée : c'est un changement de serrure ou, le plus souvent, simplement de cylindre. Ce n'est en général pas urgent : nous convenons d'un moment qui vous arrange, avec le prix annoncé avant.",
                  href: "/services/changement-de-serrure",
                  label: "Changement de serrure",
                },
                {
                  h: "Quelqu'un a forcé votre porte",
                  p: "Appelez d'abord la police au 117. Ensuite, c'est un dépannage après effraction : mise en sécurité de la porte pour la nuit, photos pour votre assurance ménage, puis devis de remise en état.",
                  href: "/services/depannage-apres-effraction",
                  label: "Dépannage après effraction",
                },
              ].map((b) => (
                <div key={b.href}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, color: "var(--color-ink)", margin: "0 0 0.5rem" }}>{b.h}</h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--color-ink-2)", lineHeight: 1.68, margin: 0, maxWidth: "66ch" }}>
                    {b.p}{" "}
                    <Link href={b.href} style={{ color: "var(--color-navy)", fontWeight: 600, textDecoration: "underline", textDecorationColor: "var(--color-brass)", textUnderlineOffset: 3 }}>
                      {b.label} →
                    </Link>
                  </p>
                </div>
              ))}
              <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--color-ink-2)", lineHeight: 1.68, margin: 0, maxWidth: "66ch" }}>
                Pour ces trois prestations, les règles sont les mêmes : le prix est annoncé au téléphone avant le déplacement, il ne
                change pas la nuit ni le week-end, et vous payez par carte, TWINT, en espèces ou sur facture. Détails sur notre page{" "}
                <Link href="/tarifs" style={{ color: "var(--color-navy)", fontWeight: 600, textDecoration: "underline", textDecorationColor: "var(--color-brass)", textUnderlineOffset: 3 }}>
                  tarifs
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <CTABanner
          variant="paper"
          eyebrow="Pas sûr de la bonne prestation ?"
          title="Décrivez votre porte."
          titleAccent="On vous dit quoi faire."
          subtitle="Au téléphone pour une urgence, par formulaire pour un conseil ou un devis détaillé. Vous parlez directement à l'artisan, pas à un standard."
          secondary={{ label: "Demander un devis gratuit", href: "/#contact" }}
        />

        {/* PROCESS RECAP */}
        <section
          style={{
            background: "var(--color-paper-2)",
            paddingTop: "clamp(3.5rem, 6vw, 5rem)",
            paddingBottom: "clamp(3.5rem, 6vw, 5rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "0.9rem",
                marginBottom: "clamp(2rem, 3.5vw, 2.8rem)",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.9rem",
                  color: "var(--color-steel)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 28,
                    height: 1,
                    background: "var(--color-brass)",
                    opacity: 0.7,
                  }}
                />
                <span>Méthode · Toutes prestations</span>
                <span
                  aria-hidden="true"
                  style={{
                    width: 28,
                    height: 1,
                    background: "var(--color-brass)",
                    opacity: 0.7,
                  }}
                />
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: "clamp(1.7rem, 3.2vw, 2.4rem)",
                  letterSpacing: "-0.022em",
                  lineHeight: 1.1,
                  color: "var(--color-ink)",
                  margin: 0,
                  maxWidth: "24ch",
                }}
              >
                Quatre étapes,{" "}
                <em
                  style={{
                    fontStyle: "normal",
                    fontVariationSettings: '"SOFT" 70',
                    fontWeight: 400,
                    color: "var(--color-brass-deep)",
                  }}
                >
                  pour chaque intervention.
                </em>
              </h2>
            </div>

            <ol
              className="svc-process"
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "1rem",
                counterReset: "step",
              }}
            >
              {PROCESS.map((p, i) => (
                <li
                  key={p.k}
                  style={{
                    background: "var(--color-paper)",
                    border: "1px solid var(--color-hairline-dark)",
                    borderRadius: 12,
                    padding: "1.2rem 1.4rem 1.3rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.4rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.66rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--color-brass-deep)",
                      fontWeight: 600,
                    }}
                  >
                    — Étape {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.18rem",
                      fontWeight: 600,
                      letterSpacing: "-0.012em",
                      color: "var(--color-ink)",
                      margin: 0,
                    }}
                  >
                    {p.k}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.9rem",
                      color: "var(--color-ink-2)",
                      lineHeight: 1.55,
                      margin: 0,
                    }}
                  >
                    {p.v}
                  </p>
                </li>
              ))}
            </ol>

            <div style={{ marginTop: "clamp(2rem, 3.5vw, 2.8rem)", textAlign: "center" }}>
              <Link
                href="/#methode"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--color-navy)",
                  fontWeight: 600,
                  borderBottom: "1.5px solid var(--color-brass)",
                  paddingBottom: 3,
                }}
              >
                Voir la méthode en détail →
              </Link>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>

      <Footer />

      <style>{`
        @media (min-width: 720px) {
          .svc-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1.5rem !important; }
        }
        @media (min-width: 1080px) {
          .svc-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 1.6rem !important; }
        }
        @media (min-width: 720px) {
          .svc-process { grid-template-columns: repeat(2, 1fr) !important; gap: 1.1rem !important; }
        }
        @media (min-width: 1080px) {
          .svc-process { grid-template-columns: repeat(4, 1fr) !important; gap: 1.1rem !important; }
        }
        @media (min-width: 880px) {
          .svc-hero-grid { grid-template-columns: 1.5fr 0.85fr !important; gap: 3rem !important; }
        }
        .svc-hero-phone:hover {
          border-color: var(--color-brass) !important;
          transform: translateY(-2px);
        }
      `}</style>
    </>
  )
}
