import Link from "next/link"
import { Logo } from "@/components/ui/Logo"
import { MobileMenu } from "@/components/layout/MobileMenu"
import { CONTACT } from "@/lib/schema"

const NAV_ITEMS = [
  { href: "/services", label: "Services" },
  { href: "/zones", label: "Zones" },
  { href: "/serrurier-urgence-24h", label: "Urgence" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/blog", label: "Conseils" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const

/** Header style « atelier » (mika74) : blanc, sticky, WhatsApp + Appeler. */
export function Header() {
  return (
    <header className="hd">
      <div className="hd-in">
        <Link href="/" aria-label="Serrurier Nova Genève — Accueil" className="hd-brand">
          <Logo size={46} priority />
          <span className="hd-name">
            <span className="hd-row">
              Serrurier <b>Nova</b>
            </span>
            <small>Genève · 24h/24</small>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hd-nav">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hd-actions">
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="hd-btn hd-wa" aria-label="Écrire sur WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z" />
            </svg>
            <span className="hd-lbl">WhatsApp</span>
          </a>
          <a href={`tel:${CONTACT.phone}`} className="hd-btn hd-call" aria-label="Appeler Serrurier Nova au 022 557 65 59">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" />
            </svg>
            <span className="hd-lbl">022 557 65 59</span>
          </a>
          <MobileMenu items={NAV_ITEMS} />
        </div>
      </div>

      <style>{`
        .hd { position: sticky; top: 0; z-index: 50; background: rgba(255,255,255,.96); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid #e4e6ec; box-shadow: 0 6px 24px -18px rgba(18,23,43,.35); }
        .hd-in { max-width: 1200px; margin: 0 auto; padding: 0 24px; height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 18px; }
        .hd-brand { display: inline-flex; align-items: center; gap: 10px; line-height: 1; }
        .hd-name { display: inline-flex; flex-direction: column; font-family: var(--font-display); }
        .hd-row { font-weight: 800; font-size: 21px; letter-spacing: -.02em; color: #12172b; white-space: nowrap; }
        .hd-row b { color: var(--color-brass-deep); font-weight: 800; }
        .hd-name small { font-family: var(--font-mono); font-size: 10px; letter-spacing: 2.5px; text-transform: uppercase; color: #6b7288; margin-top: 4px; }
        .hd-nav { display: flex; align-items: center; gap: 4px; }
        .hd-nav a { font-family: var(--font-body); font-weight: 600; font-size: 14.5px; color: #12172b; padding: 10px 11px; border-radius: 8px; transition: color .2s, background .2s; }
        .hd-nav a:hover { color: var(--color-brass-deep); background: #f8f1e0; }
        .hd-actions { display: flex; align-items: center; gap: 10px; }
        .hd-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 10px 16px; border-radius: 11px; font-family: var(--font-body); font-weight: 700; font-size: 14.5px; white-space: nowrap; transition: transform .15s, background .2s; }
        .hd-btn:hover { transform: translateY(-1px); }
        .hd-btn svg { width: 17px; height: 17px; flex: none; }
        .hd-wa { background: #15803d; color: #fff; }
        .hd-wa:hover { background: #166534; }
        .hd-call { background: var(--color-brass); color: #0e1428; font-variant-numeric: tabular-nums; }
        .hd-call:hover { background: #d6b25f; }
        @media (max-width: 1180px) { .hd-nav { display: none; } }
        @media (max-width: 620px) {
          .hd-in { height: 66px; padding: 0 16px; gap: 10px; }
          .hd-name small { display: none; }
          .hd-row { font-size: 18px; }
          .hd-lbl { display: none; }
          .hd-btn { padding: 0; width: 44px; justify-content: center; }
        }
        @media (max-width: 380px) { .hd-name { display: none; } }
      `}</style>
    </header>
  )
}
