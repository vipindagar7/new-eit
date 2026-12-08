/**
 * Cookie consent (browser only). The visitor's choice is kept in localStorage ("eit-consent") and mirrored in a
 * cookie ("eit_consent") so the server could read it too. Analytics / marketing scripts must check
 * hasConsent("analytics") / hasConsent("marketing") before loading, and can listen for the "eit:consent" event to
 * load as soon as the visitor agrees.
 */
export type ConsentCategory = "essential" | "analytics" | "marketing";
export interface ConsentState {
  categories: ConsentCategory[];
  at: number;
}

export const CONSENT_KEY = "eit-consent";
export const OPEN_CONSENT_EVENT = "eit:open-consent";
export const CONSENT_EVENT = "eit:consent";

export function readConsent(rememberDays: number): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as ConsentState;
    if (!Array.isArray(v.categories) || Date.now() - v.at > rememberDays * 86_400_000) return null;
    return v;
  } catch {
    return null;
  }
}

export function saveConsent(categories: ConsentCategory[], rememberDays: number) {
  const state: ConsentState = { categories: Array.from(new Set<ConsentCategory>(["essential", ...categories])), at: Date.now() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
  } catch {
    /* private mode: the banner simply shows again next visit */
  }
  document.cookie = `eit_consent=${state.categories.join(".")}; path=/; max-age=${rememberDays * 86_400}; SameSite=Lax`;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
  return state;
}

export function hasConsent(category: ConsentCategory, rememberDays = 180) {
  return category === "essential" || Boolean(readConsent(rememberDays)?.categories.includes(category));
}

/** Re-opens the consent panel (used by "Cookie settings" in the footer). */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
