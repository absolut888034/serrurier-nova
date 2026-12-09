import { PhoneIcon, WaIcon } from "@/components/v2/icons"
import { CONTACT } from "@/lib/schema"

/** Closing call-to-action band, same look as the home page. */
export function FinalCTA() {
  return (
    <div className="hv">
      <section className="cta-band" aria-labelledby="final-cta-title">
        <div className="wrap">
          <h2 id="final-cta-title">
            Une porte fermée ? <span>On s&apos;en occupe.</span>
          </h2>
          <p>Appelez : le serrurier vous répond directement et vous annonce le prix, gratuitement, avant de se déplacer.</p>
          <div className="hero-actions">
            <a href={`tel:${CONTACT.phone}`} className="btn btn-brass" aria-label="Appeler Serrurier Nova au 022 557 65 59">
              <PhoneIcon /> 022 557 65 59
            </a>
            <a href={CONTACT.whatsapp} className="btn btn-wa" target="_blank" rel="noopener">
              <WaIcon /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
