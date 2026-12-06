import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/site/site";
import { BRAND_COLOR } from "@/lib/constants";

/** Web app manifest: lets the site be installed to a home screen with the EIT icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.acronym,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: BRAND_COLOR,
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
