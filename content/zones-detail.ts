import data from "./zones-detail.json"
import { ZoneDetailSchema } from "./schema"
import { z } from "zod"

/**
 * Contenu propre à chaque page de commune (/zones/<slug>).
 *
 * Règles (audit SEO 2026-11-27 + CLAUDE.md) :
 * - Chaque commune a un texte réellement différent : habitat, quartiers, accès,
 *   cas typiques. Pas de phrases recyclées d'une commune à l'autre.
 * - Jamais de délai d'arrivée chiffré, jamais d'intervention ou d'avis inventés,
 *   jamais de partenariat avec des régies (non confirmé).
 * - Confirmé par Mate : 24h/24 sans majoration nuit/week-end/férié, prix annoncé
 *   avant déplacement, paiement carte/TWINT/espèces/facture, français + anglais.
 * - TODO Mate (pour chaque commune) : une intervention réelle à raconter et les
 *   avis Google de clients de la commune, s'il y en a.
 */

export interface ZoneQuartier {
  name: string
  note: string
  /** H3 of the dedicated section, e.g. "Serrurier aux Eaux-Vives". */
  heading?: string
  /** Optional dedicated paragraphs → rendered as its own H3 section with anchor. */
  body?: string[]
}

export interface ZoneFAQ {
  q: string
  a: string
}

/** Keys double as in-page anchors (#ouverture-de-porte …), targets of the 301s. */
export type ZoneServiceKey = "ouverture-de-porte" | "changement-de-serrure" | "apres-effraction"

export interface ZoneDetail {
  /** Full <title>, ≤ 60 characters, brand included once. */
  metaTitle: string
  /** Meta description, ≤ 160 characters. */
  metaDescription: string
  /** Hero lead (1–2 sentences). */
  lead: string
  /** Local context — housing, population, typical situations (reader-side, no call stats). */
  context: { title: string; body: string[] }
  /** Geography from the Châtelaine workshop — roads/bridges only, never minutes. */
  access: string[]
  quartiers: ZoneQuartier[]
  /** Commune-specific angle on each of the 3 services (2 short paragraphs max). */
  services: Record<ZoneServiceKey, string[]>
  faqs: ZoneFAQ[]
}

// Dans le JSON, une liste avec le slug de la commune en `id`.
export const ZONE_DETAILS: Record<string, ZoneDetail> = Object.fromEntries(
  z
    .array(ZoneDetailSchema)
    .parse(data)
    .map(({ id, ...detail }) => [id, detail]),
)
