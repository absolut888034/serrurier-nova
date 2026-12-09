import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/Breadcrumb"
import { PhoneIcon, WaIcon } from "@/components/v2/icons"
import { TrustBar } from "@/components/v2/TrustBar"
import { CONTACT, GOOGLE_PROFILE } from "@/lib/schema"

export interface HeroFact {
  k: string
  v: string
}

interface PageHeroProps {
  breadcrumb: BreadcrumbItem[]
  kicker: string
  /** H1 content. Wrap the key word in <span className="blk"> for the brass block. */
  title: ReactNode
  lead: ReactNode
  image?: { src: string; alt: string; tag?: string; caption?: string }
  facts?: HeroFact[]
  secondary?: { label: string; href: string }
  /** Show the Google rating pill under the buttons (default true). */
  rating?: boolean
  /** Show the four-point trust strip under the hero (default true). */
  trust?: boolean
  children?: ReactNode
}

/** Inner-page hero in the « atelier » style of the home (navy, brass stripe). */
export function PageHero({ breadcrumb, kicker, title, lead, image, facts, secondary, rating = true, trust = true, children }: PageHeroProps) {
  return (
    <>
    <div className="hv">
      <section className="hero ph" aria-labelledby="page-title">
        <div className={`wrap hero-grid${image ? "" : " ph-solo"}`}>
          <div>
            <div className="ph-bc">
              <Breadcrumb items={breadcrumb} tone="dark" />
            </div>
            <div className="kicker">{kicker}</div>
            <h1 id="page-title">{title}</h1>
            <div className="lead">{lead}</div>
            {facts && facts.length > 0 && (
              <dl className="ph-facts">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="hero-actions">
              <a href={`tel:${CONTACT.phone}`} className="btn btn-brass">
                <PhoneIcon /> 022 557 65 59
              </a>
              <a href={CONTACT.whatsapp} className="btn btn-wa" target="_blank" rel="noopener">
                <WaIcon /> WhatsApp
              </a>
              {secondary && (
                <Link href={secondary.href} className="btn btn-ghost">
                  {secondary.label}
                </Link>
              )}
            </div>
            {rating && (
              <div className="hero-badges">
                <a href={GOOGLE_PROFILE.url} target="_blank" rel="noopener" className="rating-pill">
                  <span className="stars" aria-hidden="true">★★★★★</span>
                  <b>{GOOGLE_PROFILE.ratingDisplay}</b> · {GOOGLE_PROFILE.count} avis Google
                </a>
              </div>
            )}
            {children}
          </div>

          {image && (
            <div className="stage">
              <div className="photo">
                {image.tag && <span className="tag tag-top">{image.tag}</span>}
                <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 980px) 46vw, 100vw" style={{ objectFit: "cover" }} />
                {image.caption && (
                  <span className="tag tag-bot">
                    <i aria-hidden="true" /> {image.caption}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
    {trust && <TrustBar />}
    </>
  )
}
