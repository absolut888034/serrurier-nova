/** Four-point trust strip shown under heroes (same as the home page). */
export function TrustBar() {
  return (
    <div className="hv">
      <div className="trust">
        <ul className="wrap">
          <li><span aria-hidden="true">✎</span><div><b>Devis gratuit</b><small>sans engagement</small></div></li>
          <li><span aria-hidden="true">✓</span><div><b>Prix annoncé</b><small>avant de partir</small></div></li>
          <li><span aria-hidden="true">☾</span><div><b>Même tarif</b><small>nuit, week-end, fériés</small></div></li>
          <li><span aria-hidden="true">▣</span><div><b>Carte · TWINT</b><small>espèces ou facture</small></div></li>
        </ul>
      </div>
    </div>
  )
}
