import { CONTACT } from "@/lib/schema"

/**
 * Fixed call bar at the bottom of the screen, phones only (≤ 760 px).
 * Someone locked out scrolls the page on a phone: the call button must stay
 * one tap away wherever they are. CSS only, no JS.
 */
export function MobileCallBar() {
  return (
    <nav className="mobile-call-bar" aria-label="Contacter le serrurier">
      <a href={`tel:${CONTACT.phone}`} className="mcb-call">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
        </svg>
        <span>
          Appeler <span className="mcb-num">022 557 65 59</span>
        </span>
      </a>
      <a href={CONTACT.whatsapp} className="mcb-wa" aria-label="Écrire sur WhatsApp au 076 475 08 81">
        WhatsApp
      </a>
      <style>{`
        .mobile-call-bar { display: none; }
        @media (max-width: 760px) {
          .mobile-call-bar {
            display: flex;
            gap: 0.5rem;
            position: fixed;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 60;
            padding: 0.6rem 0.75rem calc(0.6rem + env(safe-area-inset-bottom));
            background: rgba(6, 9, 20, 0.94);
            border-top: 1px solid rgba(212, 216, 226, 0.14);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
          }
          .mobile-call-bar a {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            min-height: 48px;
            border-radius: 10px;
            font-family: var(--font-body);
            font-weight: 600;
            font-size: 0.98rem;
            text-decoration: none;
          }
          .mcb-call { flex: 1 1 auto; background: var(--color-vermillion); color: #fff; }
          .mcb-num { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
          .mcb-wa {
            flex: 0 0 auto;
            padding: 0 1rem;
            color: var(--color-silver);
            border: 1px solid rgba(212, 216, 226, 0.28);
          }
          body { padding-bottom: calc(68px + env(safe-area-inset-bottom)); }
        }
        @media (max-width: 360px) {
          .mcb-num { display: none; }
        }
      `}</style>
    </nav>
  )
}
