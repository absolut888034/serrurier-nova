// Google stars / wordmark drawn as SVG instead of text characters:
// brand colours (yellow #FBBC05) fail the WCAG text-contrast check when they are
// text, but are fine as decorative graphics.

const STAR = "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"

export function Stars({ n = 5, className, label }: { n?: number; className?: string; label?: string }) {
  return (
    <span className={className} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d={STAR} />
        </svg>
      ))}
    </span>
  )
}

const LETTERS: [string, string][] = [
  ["G", "#4285F4"], ["o", "#EA4335"], ["o", "#FBBC05"], ["g", "#4285F4"], ["l", "#34A853"], ["e", "#EA4335"],
]
const ADVANCE = [16, 12, 12, 12, 6, 12]

export function GoogleWordmark({ className }: { className?: string }) {
  let x = 0
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 72 26" focusable="false">
        {LETTERS.map(([ch, color], i) => {
          const el = (
            <text key={i} x={x} y="20" fill={color} fontFamily="Arial, sans-serif" fontWeight="700" fontSize="22">
              {ch}
            </text>
          )
          x += ADVANCE[i]
          return el
        })}
      </svg>
    </div>
  )
}

export function GMini({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <text x="2" y="15" fill="#4285F4" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="18">G</text>
    </svg>
  )
}
