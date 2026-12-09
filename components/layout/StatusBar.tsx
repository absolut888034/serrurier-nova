import { LiveDot } from "@/components/ui/LiveDot"
import { LiveTime } from "@/components/ui/LiveTime"
import { GOOGLE_PROFILE } from "@/lib/schema"

export function StatusBar() {
  return (
    <div
      style={{
        background: "#0e1428",
        color: "var(--color-silver)",
        borderBottom: "1px solid var(--color-hairline)",
        fontFamily: "var(--font-mono)",
        fontSize: "0.74rem",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        fontWeight: 500,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          height: 34,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <LiveDot variant="green" />
          <span>
            Opérationnel · <LiveTime /> CET
          </span>
        </div>

        <div
          className="status-right"
          style={{ display: "flex", gap: "1.5rem", color: "var(--color-silver-2)" }}
        >
          <span>Vernier · 1219</span>
          <span>{GOOGLE_PROFILE.ratingDisplay} ★ · {GOOGLE_PROFILE.count} avis Google</span>
          <span>Joignable 24h/24</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .status-right { display: none !important; }
        }
      `}</style>
    </div>
  )
}
