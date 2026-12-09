import data from "./avis.json"
import { ReviewSchema } from "./schema"
import { z } from "zod"

export interface Review {
  author: string
  body: string
  rating: 1 | 2 | 3 | 4 | 5
  /** Optional commune, only when the reviewer actually stated it. */
  location?: string
  date: string // affichage humain "Mai 2026"
  isoDate: string // ISO pour schema
}

/**
 * Avis vérifiés — transcrits du Google Business Profile (5,0 ★ · 33 avis au 27.11.2026 — seule une sélection est transcrite ici).
 * Ne JAMAIS inventer d'avis : Google sanctionne le Review schema frauduleux.
 * Les avis Google ne mentionnent pas la commune → champ location laissé vide.
 */
export const REVIEWS: Review[] = z
  .array(ReviewSchema)
  .parse(data)
  .map(({ id: _id, ...review }) => review as Review)
