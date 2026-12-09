import Link from "next/link"
import { PhoneIcon, WaIcon } from "@/components/v2/icons"
import { CONTACT } from "@/lib/schema"

type Variant = "navy" | "paper" | "vermillion"

interface CTABannerProps {
  eyebrow?: string
  title: string
  titleAccent?: string
  subtitle?: string
  /** "vermillion" is kept for compatibility and renders like "navy" (vermillion is reserved for urgent buttons). */
  variant?: Variant
  primaryLabel?: string
  secondary?: { label: string; href: string }
}

/** Compact call-to-action card used between sections of inner pages. */
export function CTABanner({
  eyebrow = "Disponible maintenant · 24h/24",
  title,
  titleAccent,
  subtitle,
  variant = "navy",
  secondary,
}: CTABannerProps) {
  const tone = variant === "paper" ? "ctab-light" : "ctab-navy"
  return (
    <div className="hv">
      <section className={`ctab ${tone}`}>
        <div className="wrap">
          <div className="ctab-card">
            <div className="ctab-in">
              <div>
                <div className="eyebrow2">{eyebrow}</div>
                <h2>
                  {title}
                  {titleAccent && <> <span>{titleAccent}</span></>}
                </h2>
                {subtitle && <p>{subtitle}</p>}
              </div>
              <div className="hero-actions">
                <a href={`tel:${CONTACT.phone}`} className="btn btn-brass">
                  <PhoneIcon /> 022 557 65 59
                </a>
                {secondary ? (
                  <Link href={secondary.href} className="btn btn-ghost">
                    {secondary.label} →
                  </Link>
                ) : (
                  <a href={CONTACT.whatsapp} className="btn btn-wa" target="_blank" rel="noopener">
                    <WaIcon /> WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
