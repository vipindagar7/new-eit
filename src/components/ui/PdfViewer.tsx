"use client";

import { useEffect, useRef, useState } from "react";
import { Eye, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface PdfViewerProps {
  /** Public URL of the PDF. */
  file: string;
  /** Shown in the popup's title bar and used as its accessible name. */
  title: string;
  /** Label of the button that opens the popup. */
  label?: string;
  className?: string;
}

/**
 * A "View" button that opens a PDF in a popup on the same page, so a visitor never leaves it. It
 * uses the browser's own <dialog>, so Escape closes it, focus stays inside while it is open and
 * focus returns to the button afterwards, all without extra code. The PDF itself is only loaded
 * once the popup is opened, so a page full of documents costs nothing until someone looks at one.
 * A "Download" link sits in the popup too, for browsers (some phones) that cannot show a PDF inline.
 */
export function PdfViewer({ file, title, label = "View", className }: PdfViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn("group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary", className)}
      >
        {label}
        <Eye aria-hidden className="size-4" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // A click on the dim backdrop (the dialog element itself, outside its panel) closes it.
          if (event.target === event.currentTarget) setOpen(false);
        }}
        className="m-auto h-[90dvh] w-[min(64rem,94vw)] overflow-hidden rounded-2xl border-0 bg-card p-0 text-primary shadow-2xl backdrop:bg-black/60"
      >
        {open && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-primary/10 px-5 py-3">
              <p className="min-w-0 truncate text-base font-semibold">{title}</p>
              <div className="flex shrink-0 items-center gap-4">
                <a href={file} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold underline decoration-eit-accent decoration-2 underline-offset-4">
                  Download
                </a>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid size-9 place-items-center rounded-full hover:bg-primary/5">
                  <X aria-hidden className="size-5" />
                </button>
              </div>
            </div>
            <iframe src={`${file}#view=FitH`} title={title} className="min-h-0 w-full flex-1 border-0" />
          </div>
        )}
      </dialog>
    </>
  );
}
