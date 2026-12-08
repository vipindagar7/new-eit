// Cookie consent banner. "enabled": false hides it. Each category: id, label, description, required (always on).
// Scripts that need consent (analytics, marketing) must check it first — see src/lib/consent.ts.
export const cookieConsent = {
  "enabled": true,
  "title": "We value your privacy",
  "text": "We use essential cookies and browser storage to make this site work. With your permission we'd also like to use analytics cookies to understand how the site is used and improve it.",
  "policyLink": { "label": "Privacy Policy", "href": "/privacy-policy#cookies" },
  "rememberDays": 180,
  "categories": [
    { "id": "essential", "label": "Essential", "description": "Needed for the site to work — your accessibility settings, dismissed pop-ups and this cookie choice.", "required": true },
    { "id": "analytics", "label": "Analytics", "description": "Help us understand which pages are visited, so we can improve the site. No personal profile is built.", "required": false },
    { "id": "marketing", "label": "Marketing", "description": "Measure our admission campaigns on platforms like Google and Meta.", "required": false }
  ]
};
