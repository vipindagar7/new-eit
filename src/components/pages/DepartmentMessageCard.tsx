import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmartImage, initials } from "@/components/home/SmartImage";
import type { ResolvedImage } from "@/types";

interface DepartmentMessageCardProps {
  name: string;
  designation: string;
  message: string[];
  photo?: ResolvedImage;
  /**
   * "compact" (default): first paragraph only, plus a link to the full message on the section's own
   * page — used on the department overview. "full": every paragraph — used on the HoD's Message
   * section page itself.
   */
  variant?: "compact" | "full";
  /** Required for the compact variant's "Read full message" link. */
  href?: string;
  className?: string;
}

/** A department HoD's message, styled the same way as the Chairman's/Director's message cards on the About page. */
export function DepartmentMessageCard({ name, designation, message, photo, variant = "compact", href, className }: DepartmentMessageCardProps) {
  const paragraphs = variant === "full" ? message : message.slice(0, 1);

  return (
    <div data-anim="card" className={`flex flex-col gap-6 rounded-2xl border border-primary/10 bg-eit-surface p-6 sm:flex-row sm:items-start sm:p-8 ${className ?? ""}`}>
      <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-full [container-type:inline-size]">
        <SmartImage image={photo} accent="#CFE7EC" label={initials(name)} sizes="80px" />
      </div>
      <div className="min-w-0">
        <p className="text-lg font-semibold text-primary">{name}</p>
        <p className="text-sm font-medium text-muted-foreground">{designation}</p>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-primary/80">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          {paragraphs.length === 0 && variant === "compact" && <p className="italic text-muted-foreground">Message not available yet.</p>}
        </div>
        {variant === "compact" && href && (
          <Link href={href} className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Read full message
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  );
}
