import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Page-width wrapper: every section on every page uses it, so the content width is the same everywhere
 * (max 1320px, same side gutters).
 */
export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("site-container mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10", className)} {...props} />;
}
