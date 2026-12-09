import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { StatusBar } from "@/components/layout/StatusBar"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Breadcrumb } from "@/components/ui/Breadcrumb"
import { LiveDot } from "@/components/ui/LiveDot"
import { ZoneReviews } from "@/components/sections/ZoneReviews"
import { ContactForm } from "@/components/sections/ContactForm"
import { FinalCTA } from "@/components/sections/FinalCTA"

import { ZONES, proximityLabel } from "@/content/zones"
import { ZONE_DETAILS, type ZoneServiceKey } from "@/content/zones-detail"
import { breadcrumbSchema, faqSchema, CONTACT } from "@/lib/schema"

interface PageParams {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return ZONES.filter((z) => ZONE_DETAILS[z.slug]).map((z) => ({ slug: z.slug }))
}

/** Slugify quartier name → URL-safe id for anchor links (#plainpalais, #eaux-vives...). */
function quartierSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

/** The 3 service sections. `key` is the in-page anchor targeted by the 301s. */
const SERVICE_SECTIONS: { key: ZoneServiceKey; slug: string; heading: string; more: string }[] = [
  {
    key: "ouverture-de-porte",
    slug: "ouverture-de-porte",
    heading: "Ouverture de porte",
    more: "Méthode, porte claquée, clé cassée : tout sur l'ouverture de porte",
  },
  {
    key: "changement-de-serrure",
    slug: "changement-de-serrure",
    heading: "Changement de serrure",
    more: "Cylindre, serrure multipoints, poignée : tout sur le changement de serrure",
  },
  {
    key: "apres-effraction",
    slug: "depannage-apres-effraction",
    heading: "Après une effraction",
    more: "Mise en sécurité, constat, assurance : tout sur le dépannage après effraction",
  },
]

/** "à Vernier" / "au Grand-Saconnex" — French preposition for the commune. */
function aZone(name: string): string {
  return name.startsWith("Le ") ? `au ${name.slice(3)}` : `à ${name}`
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params
  const zone = ZONES.find((z) => z.slug === slug)
  const detail = ZONE_DETAILS[slug]
  if (!zone || !detail) return {}

  return {
    title: { absolute: detail.metaTitle },
    description: detail.metaDescription,
    alternates: { canonical: `/zones/${zone.slug}` },
    openGraph: {
      title: detail.metaTitle,
      description: detail.metaDescription,
      type: "website",
      locale: "fr_CH",
      url: `/zones/${zone.slug}`,
    },
  }
}

const h2Style: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 500,
  fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
  letterSpacing: "-0.022em",
  lineHeight: 1.12,
  color: "var(--color-ink)",
  margin: "0 0 1.3rem",
  maxWidth: "30ch",
}

const proseStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: "1.02rem",
  color: "var(--color-ink-2)",
  lineHeight: 1.68,
  margin: 0,
  maxWidth: "66ch",
}

const accentEm: React.CSSProperties = {
  fontStyle: "italic",
  fontVariationSettings: '"SOFT" 70',
  fontWeight: 400,
  color: "var(--color-brass-deep)",
}

export default async function ZoneDetailPage({ params }: PageParams) {
  const { slug } = await params
  const zone = ZONES.find((z) => z.slug === slug)
  const detail = ZONE_DETAILS[slug]

  if (!zone || !detail) notFound()

  const az = aZone(zone.name)
  const proximityAccent =
    zone.proximity === "immediate"
      ? "var(--color-green)"
      : zone.proximity === "near"
        ? "var(--color-brass)"
        : "var(--color-silver)"
  const quartierSections = detail.quartiers.filter((q) => q.body?.length)
  const otherZones = ZONES.filter((z) => z.slug !== zone.slug && ZONE_DETAILS[z.slug])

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
                { name: "Zones", url: "/zones" },
                { name: zone.name, url: `/zones/${zone.slug}` },
              ]),
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(detail.faqs)) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: `Serrurier ${az}`,
              serviceType: "Serrurerie",
              description: detail.metaDescription,
              areaServed: {
                "@type": "City",
                name: zone.name,
                containedInPlace: { "@type": "AdministrativeArea", name: "Canton de Genève" },
              },
              provider: { "@id": "https://www.serruriernova.ch/#business" },
              url: `https://www.serruriernova.ch/zones/${zone.slug}`,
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
            <Breadcrumb
              tone="dark"
              items={[
                { name: "Accueil", href: "/" },
                { name: "Zones", href: "/zones" },
                { name: zone.name },
              ]}
            />

            <div
              className="zd-hero-grid"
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
                  <LiveDot variant="red" size={7} />
                  {zone.name} · 24h/24 · 7j/7
                </span>

                <h1
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 500,
                    fontSize: "clamp(2.1rem, 5vw, 3.6rem)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.025em",
                    color: "var(--color-paper)",
                    margin: 0,
                    maxWidth: "20ch",
                  }}
                >
                  Serrurier{" "}
                  <em
                    style={{
                      fontStyle: "italic",
                      fontVariationSettings: '"SOFT" 70',
                      fontWeight: 400,
                      color: "var(--color-brass)",
                    }}
                  >
                    {az}.
                  </em>
                </h1>

                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "clamp(1rem, 1.4vw, 1.1rem)",
                    color: "var(--color-silver)",
                    lineHeight: 1.6,
                    maxWidth: "58ch",
                    margin: 0,
                  }}
                >
                  {detail.lead}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem", marginTop: "0.4rem" }}>
                  <a
                    href={`tel:${CONTACT.phone}`}
                    className="zd-cta-primary"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.7rem",
                      padding: "1rem 1.5rem",
                      background: "var(--color-vermillion)",
                      color: "var(--color-paper)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      borderRadius: 6,
                      transition: "background 0.2s ease, transform 0.2s ease",
                      boxShadow: "0 12px 28px -14px rgba(210, 58, 28, 0.55)",
                    }}
                  >
                    <LiveDot variant="paper" size={8} />
                    <span>
                      Appeler ·{" "}
                      <span style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}>
                        022 557 65 59
                      </span>
                    </span>
                  </a>

                  <Link
                    href="#contact"
                    className="zd-cta-secondary"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "1rem 1.4rem",
                      background: "transparent",
                      color: "var(--color-silver)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.95rem",
                      fontWeight: 500,
                      border: "1px solid rgba(212, 216, 226, 0.28)",
                      borderRadius: 6,
                      transition: "border-color 0.2s ease, color 0.2s ease",
                    }}
                  >
                    <span>Demander un devis</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              {/* Visual column: photo + coverage card */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "16 / 10",
                    overflow: "hidden",
                    borderRadius: 14,
                    border: "1px solid rgba(212, 216, 226, 0.18)",
                    background: "var(--color-navy-deep)",
                    boxShadow: "0 30px 60px -22px rgba(0,0,0,0.55)",
                  }}
                >
                  <Image
                    src="/images/gallery-07-van-geneve.png"
                    alt="Véhicule d'intervention du serrurier Nova, de nuit dans le canton de Genève"
                    fill
                    priority
                    sizes="(min-width: 980px) 45vw, 100vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(180deg, rgba(6,9,20,0) 50%, rgba(6,9,20,0.65) 100%)",
                    }}
                  />
                  <span aria-hidden="true" style={{ position: "absolute", top: 10, left: 10, width: 22, height: 22, borderTop: "1.5px solid var(--color-brass)", borderLeft: "1.5px solid var(--color-brass)" }} />
                  <span aria-hidden="true" style={{ position: "absolute", bottom: 10, right: 10, width: 22, height: 22, borderBottom: "1.5px solid var(--color-brass)", borderRight: "1.5px solid var(--color-brass)" }} />
                </div>

                <div
                  style={{
                    background: "rgba(28, 37, 72, 0.55)",
                    border: "1px solid rgba(212, 216, 226, 0.16)",
                    borderRadius: 14,
                    padding: "1.3rem 1.6rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.55rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.66rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--color-silver-2)",
                      fontWeight: 600,
                    }}
                  >
                    — Depuis l&apos;atelier de Châtelaine
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.6rem, 3.2vw, 2.2rem)",
                      fontWeight: 500,
                      letterSpacing: "-0.025em",
                      color: proximityAccent,
                      lineHeight: 1.05,
                    }}
                  >
                    {proximityLabel(zone.proximity)}
                  </span>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.84rem",
                      color: "var(--color-silver)",
                      lineHeight: 1.5,
                      margin: 0,
                    }}
                  >
                    Délai et prix confirmés au téléphone, avant tout déplacement. Sans majoration la
                    nuit, le week-end et les jours fériés.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTEXT + ACCESS */}
        <section
          style={{
            background: "var(--color-paper)",
            paddingTop: "clamp(3rem, 5vw, 4rem)",
            paddingBottom: "clamp(3rem, 5vw, 4rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container zd-context-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2.5rem" }}>
            <div>
              <h2 style={h2Style}>{detail.context.title}</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                {detail.context.body.map((p, i) => (
                  <p key={i} style={proseStyle}>
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <aside
              style={{
                alignSelf: "start",
                background: "var(--color-paper-2)",
                border: "1px solid var(--color-hairline-dark)",
                borderLeft: "3px solid var(--color-brass)",
                borderRadius: 12,
                padding: "1.4rem 1.5rem",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: "1.2rem",
                  letterSpacing: "-0.012em",
                  color: "var(--color-ink)",
                  margin: "0 0 0.8rem",
                }}
              >
                Venir {az} depuis Châtelaine
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                {detail.access.map((p, i) => (
                  <p key={i} style={{ ...proseStyle, fontSize: "0.94rem" }}>
                    {p}
                  </p>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* QUARTIERS */}
        <section
          style={{
            background: "var(--color-paper-2)",
            paddingTop: "clamp(3rem, 5vw, 4rem)",
            paddingBottom: "clamp(3rem, 5vw, 4rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container">
            <h2 style={h2Style}>
              Quartiers <em style={accentEm}>{az}.</em>
            </h2>

            <ul
              className="zd-quartiers"
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "0.7rem",
              }}
            >
              {detail.quartiers.map((q) => (
                <li
                  key={q.name}
                  style={{
                    padding: "0.95rem 1.2rem",
                    background: "var(--color-paper)",
                    border: "1px solid var(--color-hairline-dark)",
                    borderLeft: "3px solid var(--color-brass)",
                    borderRadius: 10,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.25rem",
                  }}
                >
                  {q.body?.length ? (
                    <a
                      href={`#${quartierSlug(q.name)}`}
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.05rem",
                        fontWeight: 600,
                        color: "var(--color-ink)",
                        textDecoration: "underline",
                        textDecorationColor: "var(--color-brass)",
                        textUnderlineOffset: 3,
                      }}
                    >
                      {q.name}
                    </a>
                  ) : (
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.05rem",
                        fontWeight: 600,
                        letterSpacing: "-0.012em",
                        color: "var(--color-ink)",
                      }}
                    >
                      {q.name}
                    </span>
                  )}
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.86rem", color: "var(--color-ink-2)", lineHeight: 1.5 }}>
                    {q.note}
                  </span>
                </li>
              ))}
            </ul>

            {quartierSections.length > 0 && (
              <div
                className="zd-quartier-sections"
                style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1.8rem 2.5rem", marginTop: "2.5rem" }}
              >
                {quartierSections.map((q) => (
                  <article key={q.name} id={quartierSlug(q.name)} style={{ scrollMarginTop: 100 }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.25rem",
                        fontWeight: 600,
                        letterSpacing: "-0.012em",
                        color: "var(--color-ink)",
                        margin: "0 0 0.6rem",
                      }}
                    >
                      {q.heading ?? q.name}
                    </h3>
                    {q.body!.map((p, i) => (
                      <p key={i} style={{ ...proseStyle, fontSize: "0.96rem", marginTop: i > 0 ? "0.8rem" : 0 }}>
                        {p}
                      </p>
                    ))}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SERVICES — one H2 + anchor each (targets of the retired service × commune URLs) */}
        <section
          style={{
            background: "var(--color-paper)",
            paddingTop: "clamp(3rem, 5vw, 4rem)",
            paddingBottom: "clamp(3rem, 5vw, 4rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container" style={{ maxWidth: 960, marginInline: "auto" }}>
            <p style={{ ...proseStyle, marginBottom: "2.2rem" }}>
              Porte bloquée en pleine nuit ? Consultez aussi notre page{" "}
              <Link
                href="/serrurier-urgence-24h"
                style={{ color: "var(--color-navy)", fontWeight: 600, textDecoration: "underline", textDecorationColor: "var(--color-brass)", textUnderlineOffset: 3 }}
              >
                serrurier d&apos;urgence à Genève
              </Link>
              .
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "2.6rem" }}>
              {SERVICE_SECTIONS.map((s) => (
                <section key={s.key} id={s.key} style={{ scrollMarginTop: 100 }}>
                  <h2 style={{ ...h2Style, marginBottom: "0.9rem" }}>
                    {s.heading} <em style={accentEm}>{az}</em>
                  </h2>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                    {detail.services[s.key].map((p, i) => (
                      <p key={i} style={proseStyle}>
                        {p}
                      </p>
                    ))}
                  </div>
                  <Link
                    href={`/services/${s.slug}`}
                    className="zd-more"
                    style={{
                      display: "inline-flex",
                      gap: "0.5rem",
                      marginTop: "1rem",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: "var(--color-navy)",
                      borderBottom: "1.5px solid var(--color-brass)",
                      paddingBottom: 2,
                    }}
                  >
                    {s.more} <span aria-hidden="true">→</span>
                  </Link>
                </section>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          style={{
            background: "var(--color-paper-2)",
            paddingTop: "clamp(3rem, 5vw, 4rem)",
            paddingBottom: "clamp(3rem, 5vw, 4rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container" style={{ maxWidth: 900, marginInline: "auto" }}>
            <h2 style={{ ...h2Style, textAlign: "center", marginInline: "auto" }}>
              Questions fréquentes <em style={accentEm}>{az}</em>
            </h2>

            <div style={{ borderTop: "2px solid var(--color-navy)" }}>
              {detail.faqs.map((item, i) => (
                <details key={item.q} className="faq-item" style={{ borderBottom: "1px solid var(--color-hairline-dark)" }}>
                  <summary
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr auto",
                      gap: "1.2rem",
                      alignItems: "center",
                      padding: "1.3rem 0",
                      cursor: "pointer",
                      listStyle: "none",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--color-brass-deep)", letterSpacing: "0.06em", fontWeight: 600 }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "1.08rem", fontWeight: 600, letterSpacing: "-0.01em", color: "var(--color-ink)" }}>
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="faq-plus"
                      style={{ fontFamily: "var(--font-mono)", fontSize: "1.3rem", color: "var(--color-navy)", fontWeight: 500, transition: "transform 0.3s ease, color 0.2s ease", lineHeight: 1 }}
                    >
                      +
                    </span>
                  </summary>
                  <div
                    className="faq-answer"
                    style={{
                      paddingBottom: "1.4rem",
                      paddingLeft: "calc(1.2rem + 1.5rem)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.96rem",
                      lineHeight: 1.65,
                      color: "var(--color-ink-2)",
                      maxWidth: "64ch",
                    }}
                  >
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* OTHER ZONES */}
        <section
          style={{
            background: "var(--color-paper)",
            paddingTop: "clamp(2.5rem, 4vw, 3.5rem)",
            paddingBottom: "clamp(2.5rem, 4vw, 3.5rem)",
            borderTop: "1px solid var(--color-hairline-dark)",
          }}
        >
          <div className="container">
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "1.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
              <h2 style={{ ...h2Style, fontSize: "clamp(1.3rem, 2.3vw, 1.65rem)", margin: 0 }}>Les autres communes</h2>
              <Link
                href="/zones"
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
                Toutes les zones →
              </Link>
            </div>

            <ul className="zd-other" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.55rem" }}>
              {otherZones.map((z) => (
                <li key={z.slug}>
                  <Link
                    href={`/zones/${z.slug}`}
                    className="zd-other-link"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      minHeight: 44,
                      padding: "0.7rem 1rem",
                      background: "var(--color-paper-2)",
                      border: "1px solid var(--color-hairline-dark)",
                      borderRadius: 8,
                      transition: "border-color 0.2s ease",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.92rem",
                      color: "var(--color-ink)",
                      fontWeight: 500,
                    }}
                  >
                    {z.name}
                    <span aria-hidden="true" style={{ color: "var(--color-brass-deep)" }}>
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ZoneReviews zoneName={zone.name} seed={zone.order} />

        <ContactForm />
        <FinalCTA />
      </main>

      <Footer />

      <style>{`
        @media (min-width: 880px) {
          .zd-hero-grid { grid-template-columns: 1.2fr 0.8fr !important; gap: 2.5rem !important; }
          .zd-context-grid { grid-template-columns: 1.5fr 1fr !important; gap: 3rem !important; }
          .zd-quartier-sections { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 720px) {
          .zd-quartiers { grid-template-columns: repeat(2, 1fr) !important; gap: 0.85rem !important; }
          .zd-other { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (min-width: 1080px) {
          .zd-quartiers { grid-template-columns: repeat(3, 1fr) !important; }
          .zd-other { grid-template-columns: repeat(4, 1fr) !important; }
        }
        .zd-cta-primary:hover { background: var(--color-vermillion-2) !important; transform: translateY(-1px); }
        .zd-cta-secondary:hover { border-color: var(--color-brass) !important; color: var(--color-brass) !important; }
        .zd-more:hover { color: var(--color-brass-deep) !important; }
        .zd-other-link:hover { border-color: var(--color-brass) !important; }
        .faq-item summary::-webkit-details-marker { display: none; }
        .faq-item[open] .faq-plus { transform: rotate(45deg); color: var(--color-vermillion) !important; }
        @media (max-width: 640px) {
          .faq-item .faq-answer { padding-left: 0 !important; }
        }
      `}</style>
    </>
  )
}
