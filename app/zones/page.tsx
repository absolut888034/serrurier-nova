import type { Metadata } from "next"
import Link from "next/link"

import { StatusBar } from "@/components/layout/StatusBar"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { PageHero } from "@/components/v2/PageHero"
import { CTABanner } from "@/components/sections/CTABanner"
import { FinalCTA } from "@/components/sections/FinalCTA"

import { ZONES, ZONE_REGIONS } from "@/content/zones"
import { breadcrumbSchema } from "@/lib/schema"

export const metadata: Metadata = {
  title: "Communes desservies · canton de Genève",
  description:
    "Serrurier 24h/24 dans tout le canton de Genève : Vernier, Meyrin, Genève centre, Lancy, Carouge, Onex, Thônex, Veyrier… Prix annoncé avant le déplacement.",
  alternates: { canonical: "/zones" },
  openGraph: {
    title: "Toutes les communes desservies à Genève",
    description: "Les communes du canton de Genève desservies 24h/24 par Serrurier Nova.",
    type: "website",
    locale: "fr_CH",
  },
}

export default function ZonesHubPage() {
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
                { name: "Zones desservies", url: "/zones" },
              ]),
            ),
          }}
        />

        <PageHero
          breadcrumb={[{ name: "Accueil", href: "/" }, { name: "Zones desservies" }]}
          kicker={`Zones · ${ZONES.length} communes · Canton de Genève`}
          title={<>Là où <span className="blk">nous intervenons.</span></>}
          lead="Notre atelier est à Vernier (Châtelaine). De là, nous couvrons l'ensemble du canton de Genève, 24h/24 et 7j/7, sans majoration la nuit. Voici les communes qui ont leur page, regroupées par région — le délai exact vous est annoncé au téléphone, avant tout déplacement."
          image={{
            src: "/images/v2-camionnette.jpg",
            alt: "Camionnette d'intervention du serrurier garée dans une rue résidentielle du canton de Genève",
            tag: "Tout le canton",
            caption: "Atelier · Châtelaine, Vernier",
          }}
        />

        {/* COMMUNES BY REGION */}
        <section
          style={{
            background: "var(--color-paper)",
            paddingTop: "clamp(3rem, 5vw, 4rem)",
            paddingBottom: "clamp(3rem, 5vw, 4rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container" style={{ display: "flex", flexDirection: "column", gap: "clamp(2.2rem, 4vw, 3rem)" }}>
            {ZONE_REGIONS.map((region) => (
              <div key={region.title}>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 500,
                    fontSize: "clamp(1.45rem, 2.6vw, 1.9rem)",
                    letterSpacing: "-0.022em",
                    lineHeight: 1.1,
                    color: "var(--color-ink)",
                    margin: "0 0 0.4rem",
                  }}
                >
                  {region.title}
                </h2>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "0.98rem", color: "var(--color-ink-2)", lineHeight: 1.6, margin: "0 0 1.1rem" }}>
                  {region.intro}
                </p>
                <ul className="zhub-rest" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "1fr", gap: "0.7rem" }}>
                  {region.communes.map((c) => {
                    const z = ZONES.find((zz) => zz.slug === c.slug)
                    if (!z) return null
                    return (
                      <li key={c.slug}>
                        <Link
                          href={`/zones/${z.slug}`}
                          className="zhub-line"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.3rem",
                            padding: "1rem 1.2rem",
                            background: "var(--color-paper-2)",
                            border: "1px solid var(--color-hairline-dark)",
                            borderLeft: `3px solid ${z.isBase ? "var(--color-green)" : "var(--color-brass)"}`,
                            borderRadius: 10,
                            transition: "border-color 0.2s ease, transform 0.2s ease",
                            height: "100%",
                          }}
                        >
                          <span style={{ display: "flex", justifyContent: "space-between", gap: "0.8rem", alignItems: "baseline" }}>
                            <span style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 600, letterSpacing: "-0.01em", color: "var(--color-ink)" }}>
                              Serrurier {z.name.startsWith("Le ") ? `au ${z.name.slice(3)}` : `à ${z.name}`}
                            </span>
                            <span aria-hidden="true" className="zhub-arrow" style={{ fontFamily: "var(--font-mono)", color: "var(--color-brass-deep)", transition: "transform 0.2s ease" }}>
                              →
                            </span>
                          </span>
                          <span style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", color: "var(--color-ink-2)", lineHeight: 1.5 }}>{c.line}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}

            <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--color-ink-2)", lineHeight: 1.65, margin: 0, maxWidth: "66ch" }}>
              Votre commune n&apos;a pas encore sa page — Cologny, Collonge-Bellerive, Vandœuvres ou une autre ? Nous intervenons dans les 45 communes du canton de Genève, aux mêmes conditions. Pour une urgence, voyez
              notre page{" "}
              <Link href="/serrurier-urgence-24h" style={{ color: "var(--color-navy)", fontWeight: 600, textDecoration: "underline", textDecorationColor: "var(--color-brass)", textUnderlineOffset: 3 }}>
                serrurier d&apos;urgence à Genève
              </Link>
              .
            </p>
          </div>
        </section>

        <CTABanner
          variant="paper"
          eyebrow="Une commune absente de la liste ?"
          title="On dessert"
          titleAccent="tout le canton."
          subtitle="Si votre adresse est dans le canton de Genève, nous venons — même si votre commune ne figure pas dans la liste ci-dessus. Délai confirmé au téléphone."
          secondary={{ label: "Demander un devis pour mon adresse", href: "/#contact" }}
        />

        <FinalCTA />
      </main>

      <Footer />

      <style>{`
        @media (min-width: 720px) {
          .zhub-rest { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 1080px) {
          .zhub-rest { grid-template-columns: repeat(3, 1fr) !important; }
        }
        .zhub-card:hover {
          transform: translateY(-3px);
          border-color: var(--color-green) !important;
        }
        .zhub-card:hover .zhub-cta { color: var(--color-green) !important; }
        .zhub-line:hover {
          border-color: var(--color-brass) !important;
          transform: translateX(3px);
        }
        .zhub-line:hover .zhub-arrow { transform: translateX(4px); }
      `}</style>
    </>
  )
}
