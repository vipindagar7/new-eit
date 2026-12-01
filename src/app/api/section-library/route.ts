import { NextResponse } from "next/server";
import { librarySections } from "@/lib/section-library";

/**
 * The Section Library catalog, read by the CMS (eit-cms-portal -> Section Library). Public and
 * read-only: it lists names and descriptions of layouts, never any content.
 */
export function GET() {
  return NextResponse.json({
    sections: librarySections.map(({ key, name, category, description, previewHeight, variants }) => ({
      key,
      name,
      category,
      description,
      previewHeight: previewHeight ?? 760,
      variants: variants ?? [],
      previewPath: `/section-preview/${key}`,
    })),
  });
}
