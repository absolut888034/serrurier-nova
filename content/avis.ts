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
export const REVIEWS: Review[] = [
  {
    author: "Alexandre Lopes",
    body: "Merci pour votre service rapide ! Je recommande.",
    rating: 5,
    date: "Mai 2026",
    isoDate: "2026-05-28",
  },
  {
    author: "Almir Saric",
    body:
      "Très professionnel dans le respect de nos souhaits et des travaux réalisés. Nous sommes ravis et on les recommande vivement. Merci encore du travail réalisé.",
    rating: 5,
    date: "Mai 2026",
    isoDate: "2026-05-28",
  },
  {
    author: "Enzo Damso",
    body: "Franchement je vous le recommande : il était patient, calme, à l'heure, etc.",
    rating: 5,
    date: "Mai 2026",
    isoDate: "2026-05-23",
  },
  {
    author: "Evagella Tsekoura",
    body: "Rapide, aimable et efficace. Je le recommande !",
    rating: 5,
    date: "Mai 2026",
    isoDate: "2026-05-16",
  },
  {
    author: "Samios Michalis",
    body: "Thank you for your service. Good price.",
    rating: 5,
    date: "Mai 2026",
    isoDate: "2026-05-16",
  },
  {
    author: "Jenny Minelly",
    body:
      "Great service, quick response and fair price for Geneva and for emergency service. The locksmith was very professional!",
    rating: 5,
    date: "Avril 2026",
    isoDate: "2026-04-30",
  },
  {
    author: "Sma Kast",
    body: "Très bon, performances optimales !",
    rating: 5,
    date: "Avril 2026",
    isoDate: "2026-04-30",
  },
  {
    author: "Konstantinos Moustakopoulos",
    body: "Thank you for your professionalism and fair price!",
    rating: 5,
    date: "Avril 2026",
    isoDate: "2026-04-30",
  },
  {
    author: "Radana Roncevic",
    body: "Service très rapide et professionnel.",
    rating: 5,
    date: "Mars 2026",
    isoDate: "2026-03-30",
  },
  {
    author: "Admir Huduti",
    body: "Très bon service !",
    rating: 5,
    date: "Mars 2026",
    isoDate: "2026-03-30",
  },
]
