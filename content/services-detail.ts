import data from "./services-detail.json"
import { ServiceDetailSchema } from "./schema"
import { z } from "zod"

/**
 * Contenu enrichi pour chaque page de service (cantonale).
 * Les champs de base (slug, titre, image…) restent dans `services.ts`.
 *
 * Règles : pas de délai d'arrivée chiffré (CLAUDE.md), pas de prix chiffré tant
 * que Mate ne les a pas validés, pas de partenariat régie, pas de statistique
 * inventée. Confirmé : 24h/24 sans majoration, prix annoncé avant déplacement,
 * paiement carte/TWINT/espèces/facture.
 */

export interface ServiceIncluded {
  k: string
  v: string
}

export interface ServiceFAQ {
  q: string
  a: string
}

export interface ServiceMeta {
  delay: string
  guarantee: string
  payment: string
}

/** A frequent case, rendered as an H3 with its own anchor (#porte-claquee …). */
export interface ServiceCase {
  id: string
  title: string
  body: string[]
  link?: { href: string; label: string }
}

export interface ServiceStep {
  k: string
  v: string
}

export interface ServiceDetail {
  /** Phrase d'accroche (hero subtitle, ~1 phrase). */
  lead: string
  /** Long intro après le hero (2–3 paragraphes, prose). */
  intro: string[]
  /** Cas fréquents, détaillés (H3 + ancre). */
  cases: ServiceCase[]
  /** Déroulé de l'intervention, de l'appel à la facture. */
  method: ServiceStep[]
  /** Ce que la prestation inclut. */
  includes: ServiceIncluded[]
  /** Comment le prix est fixé (sans montant). */
  pricing: string[]
  /** Données factuelles affichées dans le hero. */
  meta: ServiceMeta
  /** Questions fréquentes spécifiques à la prestation. */
  faqs: ServiceFAQ[]
  /** Phrase finale dans le CTA banner. */
  ctaTitle: string
  ctaAccent: string
}

// Dans le JSON, une liste avec le slug du service en `id`.
export const SERVICE_DETAILS: Record<string, ServiceDetail> = Object.fromEntries(
  z
    .array(ServiceDetailSchema)
    .parse(data)
    .map(({ id, ...detail }) => [id, detail]),
)
