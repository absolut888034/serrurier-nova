import type { NextConfig } from "next"
import { syncContentSchema } from "./content/schema-file"

// content/schema.generated.json : ce que le panneau NexaLab peut modifier (voir content/schema.ts).
syncContentSchema()

/**
 * Former service × commune pages (/services/<service>-a-<commune>) were
 * near-duplicates (77 % shared text) and got no impressions. Each one now
 * 301-redirects to the matching service section of the commune page.
 * Approved by Mate on 2026-11-27 (SEO audit, task T1).
 */
const RETIRED_MATRIX_SERVICES: Record<string, string> = {
  "ouverture-de-porte": "ouverture-de-porte",
  "changement-de-serrure": "changement-de-serrure",
  "depannage-apres-effraction": "apres-effraction",
}

const RETIRED_MATRIX_ZONES = [
  "vernier",
  "grand-saconnex",
  "meyrin",
  "lancy",
  "geneve",
  "onex",
  "versoix",
  "carouge",
  "plan-les-ouates",
  "chene-bougeries",
  "thonex",
  "chene-bourg",
  "bernex",
  "veyrier",
  "troinex",
]

const config: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: [],
  },
  async redirects() {
    return [
      // Canonical host: force apex (serruriernova.ch) -> www.serruriernova.ch
      // so search engines consolidate ranking signals on a single hostname.
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "serruriernova.ch" }],
        destination: "https://www.serruriernova.ch/:path*",
        permanent: true,
      },
      ...Object.entries(RETIRED_MATRIX_SERVICES).flatMap(([service, anchor]) =>
        RETIRED_MATRIX_ZONES.map((zone) => ({
          source: `/services/${service}-a-${zone}`,
          destination: `/zones/${zone}#${anchor}`,
          statusCode: 301 as const,
        })),
      ),
    ]
  },
}

export default config
