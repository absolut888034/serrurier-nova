import type { Metadata } from "next"
import Link from "next/link"

import { StatusBar } from "@/components/layout/StatusBar"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Breadcrumb } from "@/components/ui/Breadcrumb"
import { LiveDot } from "@/components/ui/LiveDot"
import { CTABanner } from "@/components/sections/CTABanner"
import { ContactForm } from "@/components/sections/ContactForm"
import { FinalCTA } from "@/components/sections/FinalCTA"

import { breadcrumbSchema, faqSchema, CONTACT } from "@/lib/schema"

/*
 * TODO Mate: prix réels à publier (ex. ouverture porte claquée, porte fermée à
 * clé, changement de cylindre standard). Tant qu'ils ne sont pas validés, cette
 * page explique comment le prix est fixé, sans aucun montant.
 */

export const metadata: Metadata = {
  title: "Prix d'un serrurier à Genève · Tarifs",
  description:
    "Combien coûte un serrurier à Genève ? Devis gratuit, prix annoncé au téléphone avant le déplacement, même tarif la nuit et le week-end. ☎ 022 557 65 59",
  alternates: { canonical: "/tarifs" },
  openGraph: {
    title: "Prix d'un serrurier à Genève : comment nous fixons le tarif",
    description: "Devis gratuit, prix annoncé avant le déplacement, sans majoration la nuit ni le week-end.",
    type: "website",
    locale: "fr_CH",
    url: "/tarifs",
  },
}

const PRINCIPLES = [
  {
    k: "Le prix avant le déplacement",
    v: "Vous décrivez la situation au téléphone, nous vous annonçons le prix : le devis est gratuit. Vous décidez ensuite si nous venons. Sans engagement tant que vous n'avez pas dit oui.",
  },
  {
    k: "Le déplacement compris",
    v: "Le prix annoncé comprend le déplacement dans le canton de Genève. Pas de « frais de route » ajoutés une fois sur place.",
  },
  {
    k: "Le même tarif à toute heure",
    v: "Aucune majoration la nuit, le week-end ni les jours fériés. Une porte claquée à 3 heures du matin coûte le même prix qu'à 15 heures.",
  },
  {
    k: "Rien de plus sans votre accord",
    v: "Si, sur place, une pièce doit être remplacée, vous en connaissez le prix avant. Vous pouvez refuser.",
  },
  {
    k: "Une facture détaillée",
    v: "Chaque pièce et chaque intervention sont détaillées. Utile pour votre assurance ou votre gérance.",
  },
  {
    k: "Le paiement que vous préférez",
    v: "Carte, TWINT, espèces ou facture.",
  },
] as const

const FACTORS = [
  {
    id: "ouverture",
    title: "Pour une ouverture de porte",
    body: [
      "Le premier critère est l'état de la porte : simplement claquée (seul le pêne demi-tour la retient) ou fermée à clé (le pêne dormant est engagé). Une porte claquée demande en général moins de travail.",
      "Le second est la serrure elle-même : un cylindre standard ne s'ouvre pas comme un cylindre haute sécurité. Si vous connaissez la marque gravée sur la clé ou sur le cylindre, donnez-la au téléphone : le prix annoncé sera plus précis.",
    ],
    link: { href: "/services/ouverture-de-porte", label: "Ouverture de porte à Genève" },
  },
  {
    id: "changement",
    title: "Pour un changement de serrure ou de cylindre",
    body: [
      "Ici, c'est surtout la pièce qui fait le prix : un cylindre standard, un cylindre haute sécurité à carte de propriété ou une serrure multipoints complète n'ont pas le même coût. La longueur du cylindre et le nombre de clés comptent aussi.",
      "Quand la porte est simple à décrire, le prix vous est donné au téléphone. Sinon, nous relevons la référence sur place et vous annonçons le montant avant la pose.",
    ],
    link: { href: "/services/changement-de-serrure", label: "Changement de serrure à Genève" },
  },
  {
    id: "effraction",
    title: "Après une effraction",
    body: [
      "Le prix de la mise en sécurité dépend des dégâts : un cylindre arraché sur une porte intacte se remplace simplement ; un cadre fendu demande une fermeture provisoire.",
      "La remise en état définitive fait l'objet d'un devis séparé, que vous pouvez transmettre à votre assurance avant de lancer les travaux.",
    ],
    link: { href: "/services/depannage-apres-effraction", label: "Dépannage après effraction à Genève" },
  },
] as const

const TARIFS_FAQS = [
  {
    q: "Combien coûte un serrurier à Genève ?",
    a: "Cela dépend surtout de la situation : porte claquée ou fermée à clé, type de serrure, pièce à remplacer ou non. C'est pour cela que nous posons quelques questions au téléphone avant de vous annoncer un prix précis, déplacement compris.",
  },
  {
    q: "Pourquoi ne pas afficher un prix « dès 80 CHF » comme d'autres ?",
    a: "Parce qu'un prix d'appel très bas ne correspond presque jamais à la facture finale. Les plateformes qui l'affichent ajoutent ensuite déplacement, majoration de nuit et pièces « obligatoires ». Nous préférons vous donner le vrai prix de votre intervention, avant de partir.",
  },
  {
    q: "Le prix est-il plus élevé la nuit ou le dimanche ?",
    a: "Non. Le tarif est le même 24h/24, 7j/7, jours fériés compris.",
  },
  {
    q: "Le prix annoncé au téléphone peut-il changer sur place ?",
    a: "Seulement si la situation est différente de ce qui a été décrit (par exemple une porte fermée à clé alors qu'elle était annoncée claquée) ou si une pièce doit être remplacée. Dans les deux cas, vous connaissez le nouveau prix avant toute intervention et vous pouvez refuser.",
  },
  {
    q: "Le devis est-il gratuit ?",
    a: "Oui, le devis est gratuit et sans engagement, au téléphone comme par écrit. Vous ne payez que l'intervention que vous avez acceptée.",
  },
  {
    q: "Puis-je avoir un devis écrit ?",
    a: "Oui, gratuitement. Pour un changement de serrure ou une remise en état après effraction, nous pouvons vous envoyer le devis par écrit (SMS, WhatsApp ou e-mail) avant l'intervention. Utilisez aussi le formulaire en bas de cette page.",
  },
  {
    q: "Un serrurier pas cher à Genève, c'est possible ?",
    a: "Le moins cher, c'est souvent d'éviter les mauvaises surprises : une ouverture sans casse plutôt qu'un cylindre remplacé inutilement, et un prix connu avant le déplacement. Méfiez-vous des numéros surtaxés et des annonces aux prix très bas.",
  },
] as const

const linkStyle: React.CSSProperties = {
  color: "var(--color-navy)",
  fontWeight: 600,
  textDecoration: "underline",
  textDecorationColor: "var(--color-brass)",
  textUnderlineOffset: 3,
}

export default function TarifsPage() {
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
                { name: "Tarifs", url: "/tarifs" },
              ]),
            ),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema([...TARIFS_FAQS])) }} />

        {/* HERO */}
        <section
          style={{
            background: "var(--color-navy-3)",
            color: "var(--color-silver)",
            position: "relative",
            overflow: "hidden",
            paddingTop: "clamp(2.5rem, 4.5vw, 4rem)",
            paddingBottom: "clamp(3rem, 5.5vw, 4.5rem)",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse 55% 60% at 85% 15%, rgba(201, 162, 74, 0.12), transparent 65%)",
              pointerEvents: "none",
            }}
          />
          <div className="container" style={{ position: "relative" }}>
            <Breadcrumb tone="dark" items={[{ name: "Accueil", href: "/" }, { name: "Tarifs" }]} />
            <div style={{ marginTop: "clamp(1.8rem, 3vw, 2.6rem)", display: "flex", flexDirection: "column", gap: "1.3rem", maxWidth: 760 }}>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: "clamp(2.05rem, 4.6vw, 3.4rem)",
                  lineHeight: 1.06,
                  letterSpacing: "-0.025em",
                  color: "var(--color-paper)",
                  margin: 0,
                }}
              >
                Prix d&apos;un serrurier à Genève :{" "}
                <em style={{ fontStyle: "normal", fontVariationSettings: '"SOFT" 70', fontWeight: 400, color: "var(--color-brass)" }}>
                  annoncé avant de partir.
                </em>
              </h1>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "clamp(1rem, 1.4vw, 1.12rem)", color: "var(--color-silver)", lineHeight: 1.6, maxWidth: "60ch", margin: 0 }}>
                Le prix d&apos;une intervention dépend de votre porte et de ce qui s&apos;est passé. Nous vous le donnons au
                téléphone, déplacement compris, avant de nous déplacer — et il ne change pas la nuit, le week-end ni les jours
                fériés.
              </p>
              <a
                href={`tel:${CONTACT.phone}`}
                className="tf-cta"
                style={{
                  alignSelf: "flex-start",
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
                  boxShadow: "0 12px 28px -14px rgba(210, 58, 28, 0.55)",
                }}
              >
                <LiveDot variant="paper" size={8} />
                <span>
                  Demander le prix ·{" "}
                  <span style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}>022 557 65 59</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* PRINCIPLES */}
        <section style={{ background: "var(--color-paper)", paddingBlock: "clamp(3.5rem, 6vw, 5rem)", borderTop: "1px solid var(--color-hairline-dark)" }}>
          <div className="container">
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "clamp(1.7rem, 3.2vw, 2.4rem)",
                letterSpacing: "-0.022em",
                lineHeight: 1.1,
                color: "var(--color-ink)",
                margin: "0 0 2rem",
                maxWidth: "26ch",
              }}
            >
              Six règles,{" "}
              <em style={{ fontStyle: "normal", fontVariationSettings: '"SOFT" 70', fontWeight: 400, color: "var(--color-brass-deep)" }}>
                quelle que soit l&apos;heure.
              </em>
            </h2>
            <ul className="tf-principles" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
              {PRINCIPLES.map((p) => (
                <li
                  key={p.k}
                  style={{
                    background: "var(--color-paper-2)",
                    border: "1px solid var(--color-hairline-dark)",
                    borderLeft: "3px solid var(--color-brass)",
                    borderRadius: 12,
                    padding: "1.2rem 1.4rem",
                  }}
                >
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem", fontWeight: 600, color: "var(--color-ink)", margin: "0 0 0.4rem" }}>{p.k}</h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.94rem", color: "var(--color-ink-2)", lineHeight: 1.6, margin: 0 }}>{p.v}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FACTORS */}
        <section style={{ background: "var(--color-paper-2)", paddingBlock: "clamp(3.5rem, 6vw, 5rem)", borderTop: "1px solid var(--color-hairline-dark)" }}>
          <div className="container" style={{ maxWidth: 960, marginInline: "auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "clamp(1.7rem, 3.2vw, 2.4rem)",
                letterSpacing: "-0.022em",
                lineHeight: 1.1,
                color: "var(--color-ink)",
                margin: "0 0 2rem",
              }}
            >
              Ce qui fait{" "}
              <em style={{ fontStyle: "normal", fontVariationSettings: '"SOFT" 70', fontWeight: 400, color: "var(--color-brass-deep)" }}>
                le prix.
              </em>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "2.2rem" }}>
              {FACTORS.map((f) => (
                <article key={f.id} id={f.id} style={{ scrollMarginTop: 100 }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.2rem, 2vw, 1.45rem)", fontWeight: 600, color: "var(--color-ink)", margin: "0 0 0.7rem" }}>
                    {f.title}
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                    {f.body.map((p, i) => (
                      <p key={i} style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--color-ink-2)", lineHeight: 1.68, margin: 0, maxWidth: "66ch" }}>
                        {p}
                      </p>
                    ))}
                  </div>
                  <Link href={f.link.href} style={{ ...linkStyle, display: "inline-block", marginTop: "0.8rem", fontSize: "0.92rem" }}>
                    {f.link.label} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BEWARE */}
        <section style={{ background: "var(--color-paper)", paddingBlock: "clamp(3.5rem, 6vw, 5rem)", borderTop: "1px solid var(--color-hairline-dark)" }}>
          <div className="container" style={{ maxWidth: 960, marginInline: "auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "clamp(1.7rem, 3.2vw, 2.4rem)",
                letterSpacing: "-0.022em",
                lineHeight: 1.1,
                color: "var(--color-ink)",
                margin: "0 0 1.2rem",
              }}
            >
              Les prix d&apos;appel{" "}
              <em style={{ fontStyle: "normal", fontVariationSettings: '"SOFT" 70', fontWeight: 400, color: "var(--color-vermillion)" }}>
                à se méfier.
              </em>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {[
                "Quand on cherche un serrurier en urgence à Genève, les premiers résultats sont souvent des annonces qui promettent une intervention « dès 80 CHF ». Derrière, il y a fréquemment une plateforme téléphonique qui envoie un intervenant inconnu et ajoute, une fois sur place, déplacement, majoration de nuit et remplacement de cylindre « obligatoire ».",
                "Trois questions suffisent à faire le tri : le prix annoncé comprend-il le déplacement ? Change-t-il la nuit ? Pouvez-vous l'avoir par écrit avant que l'intervenant parte ? Si la réponse est floue, cherchez ailleurs.",
              ].map((p, i) => (
                <p key={i} style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--color-ink-2)", lineHeight: 1.68, margin: 0, maxWidth: "66ch" }}>
                  {p}
                </p>
              ))}
              <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--color-ink-2)", lineHeight: 1.68, margin: 0, maxWidth: "66ch" }}>
                Notre guide complet :{" "}
                <Link href="/blog/comment-reconnaitre-un-faux-serrurier" style={linkStyle}>
                  comment reconnaître un faux serrurier à Genève
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <CTABanner
          variant="navy"
          eyebrow="Prix annoncé avant le déplacement"
          title="Vous voulez savoir combien ?"
          titleAccent="Appelez, on vous le dit."
          subtitle="Décrivez votre porte au téléphone : le serrurier vous annonce le prix, déplacement compris, avant de partir."
          secondary={{ label: "Demander un devis gratuit", href: "#contact" }}
        />

        {/* FAQ */}
        <section style={{ background: "var(--color-paper)", paddingBlock: "clamp(3.5rem, 6vw, 5rem)", borderTop: "1px solid var(--color-hairline-dark)" }}>
          <div className="container" style={{ maxWidth: 900, marginInline: "auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "clamp(1.7rem, 3.2vw, 2.4rem)",
                letterSpacing: "-0.022em",
                lineHeight: 1.1,
                color: "var(--color-ink)",
                margin: "0 0 1.6rem",
                textAlign: "center",
              }}
            >
              Questions sur{" "}
              <em style={{ fontStyle: "normal", fontVariationSettings: '"SOFT" 70', fontWeight: 400, color: "var(--color-brass-deep)" }}>
                les prix.
              </em>
            </h2>
            <div style={{ borderTop: "2px solid var(--color-navy)" }}>
              {TARIFS_FAQS.map((item, i) => (
                <details key={item.q} className="faq-item" style={{ borderBottom: "1px solid var(--color-hairline-dark)" }}>
                  <summary
                    style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "1.2rem", alignItems: "center", padding: "1.3rem 0", cursor: "pointer", listStyle: "none" }}
                  >
                    <span aria-hidden="true" style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--color-brass-deep)", fontWeight: 600 }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "1.08rem", fontWeight: 600, color: "var(--color-ink)" }}>{item.q}</span>
                    <span aria-hidden="true" className="faq-plus" style={{ fontFamily: "var(--font-mono)", fontSize: "1.3rem", color: "var(--color-navy)", transition: "transform 0.3s ease", lineHeight: 1 }}>
                      +
                    </span>
                  </summary>
                  <div className="faq-answer" style={{ paddingBottom: "1.4rem", paddingLeft: "calc(1.2rem + 1.5rem)", fontFamily: "var(--font-body)", fontSize: "0.96rem", lineHeight: 1.65, color: "var(--color-ink-2)", maxWidth: "64ch" }}>
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ContactForm />
        <FinalCTA />
      </main>

      <Footer />

      <style>{`
        @media (min-width: 720px) { .tf-principles { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (min-width: 1080px) { .tf-principles { grid-template-columns: repeat(3, 1fr) !important; } }
        .tf-cta:hover { background: var(--color-vermillion-2) !important; }
        .faq-item summary::-webkit-details-marker { display: none; }
        .faq-item[open] .faq-plus { transform: rotate(45deg); color: var(--color-vermillion) !important; }
        @media (max-width: 640px) { .faq-item .faq-answer { padding-left: 0 !important; } }
      `}</style>
    </>
  )
}
