import Image from "next/image"
import Link from "next/link"

import "./home.css"
import { SERVICES } from "@/content/services"
import { METHOD_STEPS } from "@/content/methode"
import { FAQ_ITEMS } from "@/content/faq"
import { REVIEWS } from "@/content/avis"
import { ZONES, ZONE_REGIONS } from "@/content/zones"
import { CONTACT, GOOGLE_PROFILE, faqSchema } from "@/lib/schema"
import { ContactForm } from "@/components/sections/ContactForm"

const TEL = `tel:${CONTACT.phone}`
const ZONE_NAME = Object.fromEntries(ZONES.map((z) => [z.slug, z.shortName ?? z.name]))

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" />
    </svg>
  )
}

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z" />
    </svg>
  )
}

const ALL_DOORS = ["Appartement", "Maison", "Garage", "Cave", "Portail", "Boîte aux lettres", "Local commercial", "Bureau"]

const PRICE_RULES = [
  { k: "01 · Devis", t: "Gratuit et sans engagement", v: "Au téléphone ou par écrit (SMS, WhatsApp, e-mail). Vous décidez ensuite si nous venons." },
  { k: "02 · Prix", t: "Annoncé avant de partir", v: "Vous connaissez le prix, déplacement compris, avant que l'artisan se mette en route." },
  { k: "03 · Nuit", t: "Même tarif 24h/24", v: "Pas de majoration la nuit, le week-end ni les jours fériés." },
  { k: "04 · Paiement", t: "Carte, TWINT, espèces", v: "Ou sur facture. Facture détaillée remise sur place, utile pour l'assurance." },
]

const TRUST_CHECKS = [
  { k: "Le prix avant le déplacement", v: "Annoncé au téléphone, déplacement compris, et identique la nuit et le week-end." },
  { k: "Une adresse que vous pouvez vérifier", v: "Atelier au Chemin De-Maisonneuve 12D, 1219 Vernier — pas une plateforme sans adresse." },
  { k: "Une facture détaillée", v: "Chaque pièce et chaque intervention écrites noir sur blanc, remise sur place." },
  { k: "Le paiement de votre choix", v: "Carte, TWINT, espèces ou facture, avec une facture détaillée à votre nom." },
]

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

export function HomeV2() {
  const reviews = REVIEWS.filter((r) => r.body.length > 60).slice(0, 6)

  return (
    <div className="hv">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQ_ITEMS)) }} />

      {/* ─── HERO ─── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div>
            <div className="kicker">Serrurier · Vernier · Canton de Genève</div>
            <h1 id="hero-title">
              Serrurier à <span style={{ whiteSpace: "nowrap" }}><span className="blk">Genève</span>,</span> 24h/24.
            </h1>
            <p className="lead">
              Ouverture de porte, changement de serrure et dépannage après effraction dans tout le canton.{" "}
              <strong>Devis gratuit</strong> et prix annoncé au téléphone, avant tout déplacement — même la nuit.
            </p>
            <div className="hero-actions">
              <a href={TEL} className="btn btn-brass">
                <PhoneIcon /> 022 557 65 59
              </a>
              <a href={CONTACT.whatsapp} className="btn btn-wa" target="_blank" rel="noopener">
                <WaIcon /> WhatsApp
              </a>
              <Link href="/tarifs" className="btn btn-ghost">
                Voir les tarifs
              </Link>
            </div>
            <div className="hero-badges">
              <a href={GOOGLE_PROFILE.url} target="_blank" rel="noopener" className="rating-pill">
                <span className="stars" aria-hidden="true">★★★★★</span>
                <b>{GOOGLE_PROFILE.ratingDisplay}</b> · {GOOGLE_PROFILE.count} avis Google
              </a>
              <span className="live">
                <i aria-hidden="true" /> Joignable maintenant · sans majoration la nuit
              </span>
            </div>
          </div>

          <div className="stage">
            <div className="photo">
              <span className="tag tag-top">Devis gratuit</span>
              <Image
                src="/images/v2-hero-palier.jpg"
                alt="Serrurier Nova ouvrant une porte d'appartement sur un palier d'immeuble à Genève"
                fill
                priority
                sizes="(min-width: 980px) 46vw, 100vw"
                style={{ objectFit: "cover" }}
              />
              <span className="tag tag-bot">
                <i aria-hidden="true" /> Atelier · Châtelaine, Vernier
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="trust">
        <ul className="wrap">
          <li>Devis gratuit</li>
          <li>Prix annoncé avant de partir</li>
          <li>Même tarif la nuit et le week-end</li>
          <li>Carte · TWINT · espèces</li>
          <li>Artisan indépendant depuis 2014</li>
        </ul>
      </div>

      {/* ─── 01 SERVICES ─── */}
      <section className="sec" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow2"><b>01</b> Nos services</div>
            <h2 className="t" id="services-title">
              Trois métiers, <span className="hl">faits à fond</span>
            </h2>
            <p className="sub">
              Le serrurier qui répond au téléphone est celui qui vient chez vous. Pas de centrale, pas de sous-traitance.
            </p>
          </div>
          <div className="cards">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="card">
                <div className="img">
                  <span className={`pill${s.tag === "Urgence" ? " urg" : ""}`}>{s.tag === "Urgence" ? "Urgence 24h/24" : "Sur rendez-vous"}</span>
                  <Image src={s.image} alt={s.title} fill sizes="(min-width: 760px) 33vw, 100vw" style={{ objectFit: "cover" }} />
                </div>
                <div className="body">
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <span className="more">En savoir plus →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BAND : toutes les portes ─── */}
      <section className="band" aria-labelledby="portes-title">
        <div className="wrap row">
          <div>
            <h2 id="portes-title">
              Toutes les portes à serrure, <span>sauf les voitures.</span>
            </h2>
            <p>Porte claquée, clé perdue ou cassée dans la serrure : dites-nous simplement ce qui est fermé.</p>
          </div>
          <ul className="chips" aria-label="Portes que nous ouvrons">
            {ALL_DOORS.map((d) => (
              <li key={d}>{d}</li>
            ))}
            <li className="no">Voitures : non</li>
          </ul>
        </div>
      </section>

      {/* ─── 02 MÉTHODE ─── */}
      <section className="sec bg2" aria-labelledby="methode-title">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow2"><b>02</b> Comment ça marche</div>
            <h2 className="t" id="methode-title">
              Un appel, <span className="hl">un prix</span>, une porte ouverte
            </h2>
          </div>
          <ol className="steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {METHOD_STEPS.map((s) => (
              <li key={s.num} className="step">
                <div className="n">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── 03 TARIFS ─── */}
      <section className="sec" id="tarifs" aria-labelledby="tarifs-title">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow2"><b>03</b> Tarifs clairs</div>
            <h2 className="t" id="tarifs-title">
              Le prix, <span className="hl">avant de partir</span>
            </h2>
            <p className="sub">À Genève, certaines plateformes annoncent un prix bas puis facturent bien plus sur place. Chez nous, c&apos;est l&apos;inverse.</p>
          </div>
          <div className="prices">
            {PRICE_RULES.map((p) => (
              <div key={p.k} className="price">
                <div className="k">{p.k}</div>
                <h3>{p.t}</h3>
                <p>{p.v}</p>
              </div>
            ))}
          </div>
          <div className="center">
            <Link href="/tarifs" className="btn btn-navy">Comment nous fixons le prix →</Link>
          </div>
        </div>
      </section>

      {/* ─── 04 ZONES ─── */}
      <section className="sec bg2" id="zones" aria-labelledby="zones-title">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow2"><b>04</b> Zones desservies</div>
            <h2 className="t" id="zones-title">
              Tout le <span className="hl">canton de Genève</span>
            </h2>
            <p className="sub">Depuis notre atelier de Châtelaine, de jour comme de nuit. Le délai vous est annoncé au téléphone, avec le prix.</p>
          </div>
          <div className="zone-grid">
            <div className="regions">
              {ZONE_REGIONS.map((r) => (
                <div key={r.title} className="region">
                  <h3>{r.title}</h3>
                  <ul>
                    {r.communes.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/zones/${c.slug}`}>{ZONE_NAME[c.slug] ?? c.slug}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <aside className="base" aria-label="Notre atelier">
              <div style={{ position: "relative", aspectRatio: "4 / 3", borderRadius: 12, overflow: "hidden" }}>
                <Image src="/images/v2-camionnette.jpg" alt="Camionnette d'intervention du serrurier dans une rue du canton de Genève" fill sizes="(min-width: 980px) 30vw, 100vw" style={{ objectFit: "cover" }} />
              </div>
              <h3>L&apos;atelier, à Vernier</h3>
              <div className="line">📍 Chemin De-Maisonneuve 12D, 1219 Vernier</div>
              <div className="line">🕑 24h/24 · 7j/7, jours fériés compris</div>
              <a href={GOOGLE_PROFILE.url} target="_blank" rel="noopener" className="btn btn-brass">Itinéraire →</a>
            </aside>
          </div>
          <div className="center">
            <Link href="/zones" className="btn btn-line">Toutes les communes →</Link>
          </div>
        </div>
      </section>

      {/* ─── 05 AVIS ─── */}
      <section className="sec" id="avis" aria-labelledby="avis-title">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow2"><b>05</b> Avis clients</div>
            <h2 className="t" id="avis-title">
              Ce qu&apos;en disent <span className="hl">nos clients</span>
            </h2>
            <div className="rev-head">
              <span className="rev-score">{GOOGLE_PROFILE.ratingDisplay}</span>
              <span className="rev-stars" aria-hidden="true">★★★★★</span>
              <a href={GOOGLE_PROFILE.url} target="_blank" rel="noopener" className="prose" style={{ fontWeight: 600, color: "var(--h-navy)" }}>
                {GOOGLE_PROFILE.count} avis sur Google →
              </a>
            </div>
          </div>
          <div className="reviews">
            {reviews.map((r) => (
              <figure key={r.author + r.date} className="review" style={{ margin: 0 }}>
                <div className="stars" aria-label={`${r.rating} sur 5`}>{"★".repeat(r.rating)}</div>
                <blockquote>« {r.body} »</blockquote>
                <figcaption className="who">
                  <span className="av" aria-hidden="true">{initials(r.author)}</span>
                  <span>
                    {r.author}
                    <small>Avis Google · {r.date}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 06 SERRURERIE À GENÈVE (texte SEO + confiance) ─── */}
      <section className="sec bg2" aria-labelledby="serrurerie-geneve">
        <div className="wrap split">
          <div className="prose">
            <div className="eyebrow2"><b>06</b> Serrurerie à Genève</div>
            <h2 className="t" id="serrurerie-geneve" style={{ marginBottom: 22 }}>
              Un artisan, <span className="hl">pas une centrale</span>
            </h2>
            <p>
              Serrurier Nova est une serrurerie indépendante installée à Vernier depuis 2014. Quand vous appelez, vous parlez
              directement au serrurier qui viendra chez vous — pas à un standard qui transmet votre demande à un inconnu.
            </p>
            <p>
              Trois prestations, faites à fond : <Link href="/services/ouverture-de-porte">l&apos;ouverture de porte</Link> (porte
              claquée, clés perdues, clé cassée, garage, cave ou portail),{" "}
              <Link href="/services/changement-de-serrure">le changement de serrure et de cylindre</Link>, et{" "}
              <Link href="/services/depannage-apres-effraction">le dépannage après effraction</Link>. Pour une porte bloquée en
              pleine nuit, voyez notre page <Link href="/serrurier-urgence-24h">serrurier d&apos;urgence à Genève</Link> ; pour
              savoir comment nous fixons le prix, notre page <Link href="/tarifs">tarifs</Link>.
            </p>
            <p>
              Chaque commune desservie a sa page, avec ses quartiers et les situations les plus fréquentes sur place — de{" "}
              <Link href="/zones/vernier">Vernier</Link> à <Link href="/zones/carouge">Carouge</Link>, en passant par{" "}
              <Link href="/zones/geneve">Genève centre</Link> et <Link href="/zones/meyrin">Meyrin</Link>.
            </p>
          </div>
          <div className="checks">
            <h3 className="ct">Faux serruriers : ce que nous faisons autrement</h3>
            <p>À Genève, des plateformes se font passer pour des artisans locaux. Voici ce que vous pouvez vérifier chez nous.</p>
            <ul>
              {TRUST_CHECKS.map((t) => (
                <li key={t.k}>
                  <span aria-hidden="true">✓</span>
                  <div>
                    <h4>{t.k}</h4>
                    <p>{t.v}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p style={{ margin: "18px 0 0", color: "#c6cbd8", fontSize: 14.5 }}>
              Guide : <Link href="/blog/comment-reconnaitre-un-faux-serrurier">comment reconnaître un faux serrurier</Link>
            </p>
          </div>
        </div>
      </section>

      {/* ─── 07 L'ARTISAN ─── */}
      <section className="sec" aria-labelledby="artisan-title">
        <div className="wrap artisan">
          <div className="photo">
            <Image src="/images/v2-atelier.jpg" alt="Établi de l'atelier de serrurerie à Vernier : clés, cylindres et machine à reproduire les clés" fill sizes="(min-width: 980px) 50vw, 100vw" style={{ objectFit: "cover" }} />
          </div>
          <div>
            <div className="eyebrow2"><b>07</b> L&apos;artisan</div>
            <h2 className="t" id="artisan-title">
              Une entreprise <span className="hl">indépendante</span>, à taille humaine
            </h2>
            <p className="sub" style={{ margin: "18px 0 0" }}>
              Pas de centrale, pas de sous-traitance. Le serrurier qui répond au téléphone est celui qui vient chez vous, avec son
              matériel et une facture à son nom. Il parle français et anglais.
            </p>
            <div className="facts">
              <div className="fact"><b>2014</b><span>dans le métier</span></div>
              <div className="fact"><b>24h/24</b><span>7j/7, sans majoration</span></div>
              <div className="fact"><b>{GOOGLE_PROFILE.ratingDisplay} ★</b><span>{GOOGLE_PROFILE.count} avis Google</span></div>
              <div className="fact"><b>FR · EN</b><span>langues parlées</span></div>
            </div>
            <div style={{ marginTop: 26 }}>
              <Link href="/a-propos" className="btn btn-line">En savoir plus sur l&apos;artisan →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 08 FAQ ─── */}
      <section className="sec bg2" id="faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow2"><b>08</b> Questions fréquentes</div>
            <h2 className="t" id="faq-title">
              Vos <span className="hl">questions</span>
            </h2>
          </div>
          <div className="faq">
            {FAQ_ITEMS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <div className="a">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />

      {/* ─── CTA ─── */}
      <section className="cta-band" aria-labelledby="cta-title">
        <div className="wrap">
          <h2 id="cta-title">
            Une porte fermée ? <span>On s&apos;en occupe.</span>
          </h2>
          <p>Appelez : le serrurier vous répond directement et vous annonce le prix, gratuitement, avant de se déplacer.</p>
          <div className="hero-actions">
            <a href={TEL} className="btn btn-brass">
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
