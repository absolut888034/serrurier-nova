"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { submitContact, type ContactState } from "@/app/actions/contact"
import { CONTACT } from "@/lib/schema"

const INITIAL: ContactState = { status: "idle", message: "" }

const TYPES = [
  { value: "ouverture", label: "Ouverture de porte" },
  { value: "changement", label: "Changement de serrure / cylindre" },
  { value: "effraction", label: "Dépannage après effraction" },
  { value: "autre", label: "Autre · Conseil" },
]

const COMMUNES = [
  "Genève", "Vernier", "Meyrin", "Lancy", "Carouge", "Onex", "Thônex", "Le Grand-Saconnex", "Versoix",
  "Plan-les-Ouates", "Chêne-Bougeries", "Chêne-Bourg", "Bernex", "Veyrier", "Troinex", "Cologny",
  "Collonge-Bellerive", "Vandœuvres",
]

function Submit() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending} className="btn btn-navy qc-submit">
      {pending ? "Envoi en cours…" : "Être rappelé →"}
    </button>
  )
}

/** Short call-back form for the home page (the full form stays on /contact). */
export function QuickContact({
  num = "09",
  id = "contact",
  defaultType = "",
  defaultVille = "",
}: {
  num?: string
  id?: string
  defaultType?: string
  defaultVille?: string
} = {}) {
  const [state, action] = useActionState(submitContact, INITIAL)
  const err = state.fieldErrors ?? {}
  const v = state.values ?? {}

  return (
    <div className="hv">
    <section className="sec bg2" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap qc">
        <div className="qc-call">
          <div className="eyebrow2" style={{ color: "var(--h-brass)" }}>{num && <b>{num}</b>} Contact</div>
          <h2 id={`${id}-title`}>Le plus rapide : <span>appelez.</span></h2>
          <p>Le serrurier répond lui-même, 24h/24. Devis gratuit et prix annoncé avant de partir.</p>
          <a href={`tel:${CONTACT.phone}`} className="qc-phone">022 557 65 59</a>
          <div className="qc-alt">
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener">WhatsApp · 076 475 08 81</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
        </div>

        <div className="qc-form">
          <h3>Ou laissez votre numéro, on vous rappelle</h3>
          {state.status === "success" ? (
            <p className="qc-ok" role="status">{state.message}</p>
          ) : (
            <form action={action} noValidate key={JSON.stringify(v)}>
              <input type="hidden" name="mode" value="rappel" />
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="qc-hp" />
              <div className="qc-grid">
                <label>
                  <span>Nom *</span>
                  <input name="nom" defaultValue={v.nom ?? ""} autoComplete="name" required aria-invalid={!!err.nom} />
                  {err.nom && <em>{err.nom}</em>}
                </label>
                <label>
                  <span>Téléphone *</span>
                  <input name="telephone" defaultValue={v.telephone ?? ""} type="tel" autoComplete="tel" inputMode="tel" required aria-invalid={!!err.telephone} />
                  {err.telephone && <em>{err.telephone}</em>}
                </label>
                <label>
                  <span>Commune *</span>
                  <input name="ville" list="qc-communes" defaultValue={v.ville ?? defaultVille} autoComplete="address-level2" required aria-invalid={!!err.ville} />
                  <datalist id="qc-communes">
                    {COMMUNES.map((c) => <option key={c} value={c} />)}
                  </datalist>
                  {err.ville && <em>{err.ville}</em>}
                </label>
                <label>
                  <span>Intervention *</span>
                  <select name="type" defaultValue={v.type ?? defaultType} required aria-invalid={!!err.type}>
                    <option value="" disabled>Choisir…</option>
                    {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                  {err.type && <em>{err.type}</em>}
                </label>
                <label className="qc-full">
                  <span>Message <small>(facultatif)</small></span>
                  <textarea name="message" defaultValue={v.message ?? ""} rows={3} placeholder="Porte claquée, clé cassée, marque de la serrure…" />
                </label>
              </div>
              {state.status === "error" && <p className="qc-err" role="alert">{state.message}</p>}
              <Submit />
              <p className="qc-note">Vos coordonnées servent uniquement à vous rappeler. Formulaire complet sur la page <a href="/contact">contact</a>.</p>
            </form>
          )}
        </div>
      </div>
    </section>
    </div>
  )
}
