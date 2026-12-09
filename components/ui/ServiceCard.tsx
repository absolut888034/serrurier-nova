import Image from "next/image"
import Link from "next/link"
import type { Service } from "@/content/services"

/** Service card in the « atelier » style (same as the home page cards). */
export function ServiceCard({ service }: { service: Service; index?: number }) {
  const isUrgence = service.tag === "Urgence"
  return (
    <div className="hv" style={{ display: "flex", width: "100%", background: "transparent" }}>
      <Link href={`/services/${service.slug}`} className="card" style={{ width: "100%" }}>
        <div className="img">
          <span className={`pill${isUrgence ? " urg" : ""}`}>{isUrgence ? "Urgence 24h/24" : "Sur rendez-vous"}</span>
          <Image src={service.image} alt={service.title} fill sizes="(min-width: 760px) 33vw, 100vw" style={{ objectFit: "cover" }} />
        </div>
        <div className="body">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <span className="more">En savoir plus →</span>
        </div>
      </Link>
    </div>
  )
}
