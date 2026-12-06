import { partners as partnersData } from "@/data/training/partners";
import { publicFileExists } from "@/lib/public-files";

export interface PartnerLogo {
  name: string;
  logo: string;
}

const partners: PartnerLogo[] = (partnersData as PartnerLogo[]).filter((p) => publicFileExists(p.logo));

/**
 * The partner logo for a provider text such as "Cisco" or "Anudip Foundation / Cisco": the first partner named in it
 * (word match, case-insensitive). Null when no listed partner is named, so the caller shows the text.
 */
export function partnerLogoFor(provider?: string | null): PartnerLogo | null {
  if (!provider) return null;
  for (const part of provider.split("/").map((s) => s.trim())) {
    const hit = partners.find((p) => new RegExp(`\\b${p.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(part));
    if (hit) return hit;
  }
  return null;
}

/** Logos keyed by provider text, for client components that cannot read the data files themselves. */
export function partnerLogoMap(providers: (string | undefined | null)[]): Record<string, PartnerLogo> {
  const map: Record<string, PartnerLogo> = {};
  for (const p of providers) {
    const hit = p ? partnerLogoFor(p) : null;
    if (p && hit) map[p] = hit;
  }
  return map;
}
