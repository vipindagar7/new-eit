import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { spawn } from "node:child_process";
import { legacyRedirects } from "./src/lib/data/legacy/redirects";

/**
 * Pictures uploaded in the CMS are served from the CMS's own address (derived from CMS_API_URL),
 * so next/image must be told that address is allowed. A local CMS (localhost / private network)
 * also needs dangerouslyAllowLocalIP, which Next 16 blocks by default; it is switched on only
 * when the CMS address itself is local, never for a public CMS.
 */
function cmsImageConfig(): NonNullable<NextConfig["images"]> {
  // YouTube thumbnails are used as podcast covers.
  const remotePatterns: NonNullable<NonNullable<NextConfig["images"]>["remotePatterns"]> = [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }];
  let local = false;
  try {
    const api = process.env.CMS_API_URL;
    if (api) {
      const u = new URL(api);
      remotePatterns.push({
        protocol: u.protocol === "https:" ? "https" : "http",
        hostname: u.hostname,
        ...(u.port ? { port: u.port } : {}),
        pathname: "/**",
      });
      local = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?$)/.test(u.hostname);
    }
  } catch {
    // CMS_API_URL is not a valid URL: cms-status explains this; images just stay local-only.
  }
  return { remotePatterns, qualities: [75, 80], ...(local ? { dangerouslyAllowLocalIP: true } : {}) };
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: cmsImageConfig(),
  poweredByHeader: false,
  experimental: {
    // Lets `next build`/`next dev` auto-apply future non-breaking security patches within this
    // major version without stopping to nudge for an upgrade each time — set by the official
    // `next upgrade --agent=security` flow (Next.js 16.3.5 -> 16.4.2, see commit history).
    agentUpgrade: "security",
  },

  // Every URL of the old PHP website keeps working (308 permanent redirect).
  async redirects() {
    return legacyRedirects.map((redirect) => ({ ...redirect, permanent: true }));
  },
};

/**
 * `npm run dev` also starts the data check (scripts/check-data.mjs) in watch mode: it reports once at startup and
 * again whenever a file in src/data changes — missing department fields, the same fact differing between pages,
 * name spellings, fee totals. Only in development; builds are not affected. Set DATA_CHECK=off to skip it.
 */
function startDataCheck() {
  if (process.env.DATA_CHECK === "off" || process.env.__EIT_DATA_CHECK) return;
  process.env.__EIT_DATA_CHECK = "1"; // inherited by Next's worker processes, so only one watcher starts
  const child = spawn(process.execPath, ["--no-warnings", "scripts/check-data.mjs", "--watch"], { stdio: "inherit", cwd: process.cwd() });
  const stop = () => child.kill();
  process.once("exit", stop);
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
}

export default function config(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER) startDataCheck();
  return nextConfig;
}
