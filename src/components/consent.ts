export type Consent = "all" | "necessary" | null;
const KEY = "jc-consent";
export const CONSENT_EVENT = "jc-consent-change";
export const OPEN_EVENT = "jc-consent-open";

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === "all" || v === "necessary" ? v : null;
  } catch {
    return null;
  }
}
export function writeConsent(v: Exclude<Consent, null>) {
  try { localStorage.setItem(KEY, v); } catch { /* depolama kapalı olabilir */ }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: v }));
}
