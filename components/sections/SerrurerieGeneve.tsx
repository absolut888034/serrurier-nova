import Link from "next/link"
import { GOOGLE_PROFILE } from "@/lib/schema"

/**
 * Home section targeting « serrurerie Genève » + anti-fake-locksmith trust block
 * (SEO audit 2026-11-27, task T3). Links to the 3 service pages, the urgence
 * page, the tarifs page and the commune pages.
 * TODO Mate: ajouter le prénom/nom et une vraie photo de l'artisan dans le bloc confiance.
 */

const COMMUNE_LINKS = [
  { slug: "vernier", label: "Vernier" },
  { slug: "meyrin", label: "Meyrin" },
  { slug: "geneve", label: "Genève centre" },
  { slug: "lancy", label: "Lancy" },
  { slug: "carouge", label: "Carouge" },
  { slug: "onex", label: "Onex" },
  { slug: "thonex", label: "Thônex" },
  { slug: "veyrier", label: "Veyrier" },
  { slug: "bernex", label: "Bernex" },
  { slug: "plan-les-ouates", label: "Plan-les-Ouates" },
] as const

const TRUST_CHECKS = [
  {
    k: "Le prix avant le déplacement",
    v: "Annoncé au téléphone, déplacement compris, et identique la nuit et le week-end.",
  },
  {
    k: "Une adresse que vous pouvez vérifier",
    v: "Atelier au Chemin De-Maisonneuve 12D, 1219 Vernier — pas une plateforme sans adresse.",
  },
  {
    k: "Une facture détaillée",
    v: "Chaque pièce et chaque intervention écrites noir sur blanc, remise sur place.",
  },
  {
    k: "Le paiement de votre choix",
    v: "Carte, TWINT, espèces ou facture, avec une facture détaillée à votre nom.",
  },
] as const

const link: React.CSSProperties = {
  color: "var(--color-navy)",
  fontWeight: 600,
  textDecoration: "underline",
  textDecorationColor: "var(--color-brass)",
  textUnderlineOffset: 3,
}

export function SerrurerieGeneve() {
  return (
    <section
      aria-labelledby="serrurerie-geneve"
      style={{
        background: "var(--color-paper)",
        paddingTop: "clamp(3.5rem, 6vw, 5rem)",
        paddingBottom: "clamp(3.5rem, 6vw, 5rem)",
        borderTop: "1px solid var(--color-hairline-dark)",
      }}
    >
      <div className="container sg-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2.5rem" }}>
        <div>
          <h2
            id="serrurerie-geneve"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "clamp(1.7rem, 3.2vw, 2.4rem)",
              letterSpacing: "-0.022em",
              lineHeight: 1.1,
              color: "var(--color-ink)",
              margin: "0 0 1.2rem",
              maxWidth: "24ch",
            }}
          >
            Serrurerie à Genève :{" "}
            <em style={{ fontStyle: "italic", fontVariationSettings: '"SOFT" 70', fontWeight: 400, color: "var(--color-brass-deep)" }}>
              un artisan, pas une centrale.
            </em>
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "64ch" }}>
            <p style={prose}>
              Serrurier Nova est une serrurerie indépendante installée à Vernier depuis 2014. Quand vous appelez, vous parlez
              directement au serrurier qui viendra chez vous — pas à un standard qui transmet votre demande à un inconnu.
            </p>
            <p style={prose}>
              Trois prestations, faites à fond :{" "}
              <Link href="/services/ouverture-de-porte" style={link}>
                l&apos;ouverture de porte
              </Link>{" "}
              (porte claquée, clés perdues, clé cassée),{" "}
              <Link href="/services/changement-de-serrure" style={link}>
                le changement de serrure et de cylindre
              </Link>
              , et{" "}
              <Link href="/services/depannage-apres-effraction" style={link}>
                le dépannage après effraction
              </Link>
              . Pour une porte bloquée en pleine nuit, voyez notre page{" "}
              <Link href="/serrurier-urgence-24h" style={link}>
                serrurier d&apos;urgence à Genève
              </Link>
              ; pour savoir comment nous fixons le prix, notre page{" "}
              <Link href="/tarifs" style={link}>
                tarifs
              </Link>
              .
            </p>
            <p style={prose}>
              Nous intervenons dans les 45 communes du canton. Chaque commune a sa page, avec ses quartiers et les situations les
              plus fréquentes sur place :
            </p>
          </div>

          <ul style={{ listStyle: "none", margin: "1rem 0 0", padding: 0, display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {COMMUNE_LINKS.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/zones/${c.slug}`}
                  className="sg-chip"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: 44,
                    padding: "0.5rem 0.95rem",
                    border: "1px solid var(--color-hairline-dark)",
                    borderRadius: 999,
                    background: "var(--color-paper-2)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.88rem",
                    fontWeight: 500,
                    color: "var(--color-ink)",
                  }}
                >
                  Serrurier à {c.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/zones"
                className="sg-chip"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 44,
                  padding: "0.5rem 0.95rem",
                  borderRadius: 999,
                  fontFamily: "var(--font-body)",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  color: "var(--color-navy)",
                }}
              >
                Toutes les communes →
              </Link>
            </li>
          </ul>
        </div>

        {/* Trust block — how to recognise a real locksmith */}
        <aside
          aria-labelledby="vrai-serrurier"
          style={{
            alignSelf: "start",
            background: "var(--color-navy-3)",
            color: "var(--color-silver)",
            borderRadius: 14,
            padding: "1.8rem 1.7rem",
            border: "1px solid rgba(212, 216, 226, 0.14)",
          }}
        >
          <h2
            id="vrai-serrurier"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "1.45rem",
              letterSpacing: "-0.015em",
              color: "var(--color-paper)",
              margin: "0 0 0.4rem",
            }}
          >
            Faux serruriers : ce que nous faisons{" "}
            <em style={{ fontStyle: "italic", fontVariationSettings: '"SOFT" 70', fontWeight: 400, color: "var(--color-brass)" }}>
              autrement.
            </em>
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", lineHeight: 1.55, color: "var(--color-silver-2)", margin: "0 0 1.2rem" }}>
            À Genève, des plateformes se font passer pour des artisans locaux. Voici ce que vous pouvez vérifier chez nous.
          </p>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            {TRUST_CHECKS.map((t) => (
              <li key={t.k} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "0.8rem" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: "rgba(95, 138, 61, 0.2)",
                    border: "1px solid rgba(95, 138, 61, 0.6)",
                    color: "var(--color-paper)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    marginTop: 2,
                  }}
                >
                  ✓
                </span>
                <div>
                  <h3 style={{ fontFamily: "var(--font-body)", fontSize: "0.98rem", fontWeight: 600, color: "var(--color-paper)", margin: "0 0 0.2rem" }}>{t.k}</h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", lineHeight: 1.5, color: "var(--color-silver)", margin: 0 }}>{t.v}</p>
                </div>
              </li>
            ))}
          </ul>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", color: "var(--color-silver)", margin: "1.3rem 0 0", lineHeight: 1.5 }}>
            Et {GOOGLE_PROFILE.count} avis clients sur{" "}
            <a href={GOOGLE_PROFILE.url} target="_blank" rel="noopener" style={{ color: "var(--color-brass)", textDecoration: "underline", textUnderlineOffset: 3 }}>
              notre fiche Google
            </a>
            .
          </p>
          <Link
            href="/blog/comment-reconnaitre-un-faux-serrurier"
            className="sg-guide"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 44,
              marginTop: "0.6rem",
              fontFamily: "var(--font-body)",
              fontSize: "0.9rem",
              fontWeight: 600,
              color: "var(--color-brass)",
              borderBottom: "1.5px solid var(--color-brass)",
            }}
          >
            Guide : reconnaître un faux serrurier →
          </Link>
        </aside>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .sg-grid { grid-template-columns: 1.35fr 1fr !important; gap: 3.5rem !important; }
        }
        .sg-chip:hover { border-color: var(--color-brass) !important; }
        .sg-guide:hover { color: var(--color-paper) !important; }
      `}</style>
    </section>
  )
}

const prose: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: "1.02rem",
  color: "var(--color-ink-2)",
  lineHeight: 1.68,
  margin: 0,
}
