import Link from "next/link";
import type { NoticeView } from "@/types/sections";
import { cn } from "@/lib/utils";
import { SectionNote } from "./SectionNote";

interface DepartmentNoticesProps {
  notices: NoticeView[];
  /** Used only in the empty-state copy, e.g. "CSE". */
  departmentShortName: string;
  className?: string;
}

/**
 * A department's notice board: its own circulars plus any institute-wide notice, newest first.
 * Same list styling as the site-wide notices list on /events, so every notice board on the site
 * reads the same way. An "Institute-wide" tag marks entries that aren't specific to this
 * department, so it's clear at a glance why they're mixed in here.
 */
export function DepartmentNotices({ notices, departmentShortName, className }: DepartmentNoticesProps) {
  if (notices.length === 0) {
    return (
      <SectionNote title="No notices right now" className={className}>
        Circulars for the {departmentShortName} department, and any institute-wide notice, will be listed here as
        they are issued.
      </SectionNote>
    );
  }

  return (
    <ol className={cn("divide-y divide-primary/10 border-y border-primary/10", className)}>
      {notices.map((notice) => {
        const instituteWide = !notice.departmentSlugs || notice.departmentSlugs.length === 0;
        const content = (
          <div data-anim="row" className="flex flex-wrap items-center justify-between gap-3 py-4">
            <p className="text-base font-medium text-primary">
              {notice.important && (
                <span className="mr-2 rounded-full bg-eit-rose/30 px-2.5 py-0.5 text-xs font-bold text-primary">New</span>
              )}
              {instituteWide && (
                <span className="mr-2 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary/70">
                  Institute-wide
                </span>
              )}
              {notice.title}
            </p>
            <p className="shrink-0 text-sm text-muted-foreground">{notice.dateLabel}</p>
          </div>
        );
        return <li key={notice.id}>{notice.href ? <Link href={notice.href} className="block hover:bg-primary/5">{content}</Link> : content}</li>;
      })}
    </ol>
  );
}
