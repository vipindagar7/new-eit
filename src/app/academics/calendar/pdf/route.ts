import { PDFDocument, StandardFonts, rgb, degrees, type PDFFont, type PDFPage } from "pdf-lib";
import { academicCalendar } from "@/lib/data/academics/academic-calendar";
import type { CalendarEntry } from "@/lib/data/academics/academic-calendar";
import { siteConfig } from "@/lib/data/site/site";

/**
 * GET /academics/calendar/pdf?session=<id>
 * The academic calendar of one session as an A4 PDF: institute letterhead (mark, name, approvals, address and
 * contact), the semester title, then a table of every entry. Generated from src/data academics.academicCalendar,
 * so the PDF always matches the page.
 */

const NAVY = rgb(23 / 255, 50 / 255, 77 / 255);
const TEAL = rgb(82 / 255, 188 / 255, 189 / 255);
const ROSE = rgb(231 / 255, 155 / 255, 178 / 255);
const GREY = rgb(0.38, 0.42, 0.47);
const LINE = rgb(0.85, 0.88, 0.91);
const STRIPE = rgb(0.965, 0.975, 0.985);
const TYPE_FILL: Record<CalendarEntry["type"], ReturnType<typeof rgb>> = {
  academic: rgb(0.81, 0.906, 0.925),
  exam: rgb(0.953, 0.769, 0.667),
  holiday: rgb(0.906, 0.608, 0.698),
  break: rgb(0.894, 0.827, 0.737),
  event: rgb(0.827, 0.914, 0.863),
};

const SINGULAR: Record<CalendarEntry["type"], string> = { academic: "Academic", exam: "Examination", holiday: "Holiday", break: "Break", event: "Event" };

const A4 = { w: 595.28, h: 841.89 };
const M = 42; // page margin

/** Helvetica uses WinAnsi: replace characters it cannot encode. */
const safe = (s: string) =>
  s
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/…/g, "...")
    .replace(/₹/g, "Rs.")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).replace("Sept", "Sep");
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" });

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const words = safe(text).split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) <= width) line = next;
    else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

function letterhead(page: PDFPage, bold: PDFFont, regular: PDFFont): number {
  const top = A4.h - M;
  // The EIT mark: three slanted bars (navy, teal, rose).
  const bars: [number, number, ReturnType<typeof rgb>][] = [
    [0, 30, NAVY],
    [13, 37, TEAL],
    [26, 24, ROSE],
  ];
  for (const [x, h, color] of bars) {
    page.drawRectangle({ x: M + 4 + x, y: top - 44, width: 10, height: h, color, xSkew: degrees(10) });
  }
  const tx = M + 58;
  page.drawText("ECHELON INSTITUTE OF TECHNOLOGY", { x: tx, y: top - 14, size: 17, font: bold, color: NAVY });
  page.drawText(safe(siteConfig.affiliations.join("  |  ")), { x: tx, y: top - 29, size: 8.5, font: regular, color: GREY });
  page.drawText(safe(siteConfig.contact.address), { x: tx, y: top - 41, size: 8.5, font: regular, color: GREY });
  page.drawText(safe(`Phone: ${siteConfig.contact.phone}   |   Email: ${siteConfig.contact.email}   |   www.eitfaridabad.com`), { x: tx, y: top - 53, size: 8.5, font: regular, color: GREY });
  // Double rule under the letterhead.
  page.drawRectangle({ x: M, y: top - 66, width: A4.w - 2 * M, height: 2.2, color: NAVY });
  page.drawRectangle({ x: M, y: top - 70, width: A4.w - 2 * M, height: 0.8, color: TEAL });
  return top - 70;
}

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("session");
  const session = academicCalendar.sessions.find((s) => s.id === id) ?? academicCalendar.sessions.find((s) => s.entries.length > 0);
  if (!session || session.entries.length === 0) return new Response("Academic calendar not found", { status: 404 });

  const pdf = await PDFDocument.create();
  pdf.setTitle(`Academic Calendar - ${session.title} - Echelon Institute of Technology`);
  pdf.setAuthor("Echelon Institute of Technology, Faridabad");
  pdf.setSubject("Academic Calendar");
  pdf.setCreator("eitfaridabad.com");
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);

  // Columns: S.No | Date(s) | Day | Particulars | Category
  const cols = [
    { label: "S.No.", w: 34 },
    { label: "Date(s)", w: 122 },
    { label: "Day", w: 52 },
    { label: "Particulars", w: 0 },
    { label: "Category", w: 78 },
  ];
  const tableW = A4.w - 2 * M;
  cols[3].w = tableW - cols.reduce((sum, c) => sum + c.w, 0);
  const xs = cols.reduce<number[]>((acc, c, i) => [...acc, i === 0 ? M : acc[i - 1] + cols[i - 1].w], []);

  const pages: PDFPage[] = [];
  let page = pdf.addPage([A4.w, A4.h]);
  pages.push(page);
  let y = letterhead(page, bold, regular) - 26;

  // Title block
  const title = `ACADEMIC CALENDAR  -  ${session.title.toUpperCase()}`;
  page.drawText(safe(title), { x: (A4.w - bold.widthOfTextAtSize(safe(title), 14)) / 2, y, size: 14, font: bold, color: NAVY });
  y -= 16;
  const sub = [session.semesters, `${fmt(session.startDate)} to ${fmt(session.endDate)}`].filter(Boolean).join("   |   ");
  page.drawText(safe(sub), { x: (A4.w - regular.widthOfTextAtSize(safe(sub), 9.5)) / 2, y, size: 9.5, font: regular, color: GREY });
  y -= 22;

  const header = () => {
    page.drawRectangle({ x: M, y: y - 20, width: tableW, height: 20, color: NAVY });
    cols.forEach((c, i) => page.drawText(c.label, { x: xs[i] + 6, y: y - 14, size: 9, font: bold, color: rgb(1, 1, 1) }));
    y -= 20;
  };
  header();

  const rows = [...session.entries].sort((a, b) => a.date.localeCompare(b.date));
  rows.forEach((entry, index) => {
    const multi = entry.endDate && entry.endDate !== entry.date;
    const dates = multi ? `${fmt(entry.date)} to ${fmt(entry.endDate as string)}` : fmt(entry.date);
    const days = multi ? `${day(entry.date)} - ${day(entry.endDate as string)}` : day(entry.date);
    const cells = [
      [String(index + 1)],
      wrap(dates, regular, 9, cols[1].w - 12),
      wrap(days, regular, 9, cols[2].w - 12),
      wrap(entry.title, regular, 9, cols[3].w - 12),
      [SINGULAR[entry.type]],
    ];
    const rowH = Math.max(...cells.map((c) => c.length)) * 11.5 + 9;

    if (y - rowH < M + 40) {
      page = pdf.addPage([A4.w, A4.h]);
      pages.push(page);
      y = A4.h - M;
      page.drawText(safe(`Academic Calendar - ${session.title} (continued)`), { x: M, y: y - 10, size: 9.5, font: bold, color: NAVY });
      y -= 22;
      header();
    }

    if (index % 2 === 1) page.drawRectangle({ x: M, y: y - rowH, width: tableW, height: rowH, color: STRIPE });
    // Category pill
    const label = cells[4][0];
    const pillW = Math.min(cols[4].w - 10, bold.widthOfTextAtSize(label, 8) + 12);
    page.drawRectangle({ x: xs[4] + 5, y: y - 6 - 13, width: pillW, height: 13, color: TYPE_FILL[entry.type] });
    page.drawText(label, { x: xs[4] + 11, y: y - 15.5, size: 8, font: bold, color: NAVY });

    cells.slice(0, 4).forEach((lines, i) => {
      lines.forEach((line, li) => page.drawText(line, { x: xs[i] + 6, y: y - 15 - li * 11.5, size: 9, font: i === 3 ? bold : regular, color: i === 3 ? NAVY : rgb(0.2, 0.25, 0.3) }));
    });
    page.drawLine({ start: { x: M, y: y - rowH }, end: { x: M + tableW, y: y - rowH }, thickness: 0.6, color: LINE });
    y -= rowH;
  });

  // Notes and signature
  const notes = [
    session.provisional ? academicCalendar.note ?? "These dates are provisional." : undefined,
    "Holidays are as per the Government of Haryana / GGSIPU list. Examination dates follow the GGSIPU date sheet.",
  ].filter(Boolean) as string[];
  if (y < M + 110) {
    page = pdf.addPage([A4.w, A4.h]);
    pages.push(page);
    y = A4.h - M;
  }
  y -= 18;
  page.drawText("Notes", { x: M, y, size: 9.5, font: bold, color: NAVY });
  y -= 13;
  for (const n of notes) {
    for (const line of wrap(`- ${n}`, regular, 8.5, tableW)) {
      page.drawText(line, { x: M, y, size: 8.5, font: regular, color: GREY });
      y -= 11;
    }
  }
  y -= 36;
  page.drawText("Director", { x: A4.w - M - bold.widthOfTextAtSize("Director", 10), y, size: 10, font: bold, color: NAVY });
  page.drawText("Echelon Institute of Technology", { x: A4.w - M - regular.widthOfTextAtSize("Echelon Institute of Technology", 8.5), y: y - 12, size: 8.5, font: regular, color: GREY });

  // Footer on every page
  const generated = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  pages.forEach((p, i) => {
    p.drawLine({ start: { x: M, y: M - 6 }, end: { x: A4.w - M, y: M - 6 }, thickness: 0.6, color: LINE });
    p.drawText(safe(`Echelon Institute of Technology, Faridabad  |  Generated on ${generated}`), { x: M, y: M - 18, size: 7.5, font: regular, color: GREY });
    const pn = `Page ${i + 1} of ${pages.length}`;
    p.drawText(pn, { x: A4.w - M - regular.widthOfTextAtSize(pn, 7.5), y: M - 18, size: 7.5, font: regular, color: GREY });
  });

  const bytes = await pdf.save();
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="EIT-Academic-Calendar-${session.id}.pdf"`,
      "Cache-Control": "public, max-age=300",
    },
  });
}
