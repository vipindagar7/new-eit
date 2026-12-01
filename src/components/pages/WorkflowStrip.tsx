import { Atom, Award, BookOpen, Briefcase, Cpu, Globe2, Lightbulb, Network, Rocket, Search, Users, Wrench, type LucideIcon } from "lucide-react";
import { getWorkflowSteps, type WorkflowIcon } from "@/lib/design-content";
import { cn } from "@/lib/utils";

const icons: Record<WorkflowIcon, LucideIcon> = {
  search: Search,
  atom: Atom,
  cpu: Cpu,
  wrench: Wrench,
  network: Network,
  globe: Globe2,
  lightbulb: Lightbulb,
  rocket: Rocket,
  award: Award,
  users: Users,
  book: BookOpen,
  briefcase: Briefcase,
};

/** Solid pastels for the step badges: navy icons stay readable on them in both themes. */
const pastels = ["bg-eit-mist", "bg-eit-sage", "bg-eit-peach", "bg-eit-blush", "bg-eit-butter", "bg-eit-lilac"] as const;

/**
 * The student-journey stepper: numbered pastel badges on one rail, each with a short label, ending in an
 * emphasised final step. Steps are CMS-managed (Workflow Steps); a page shows the strip when "Show workflow strip
 * under the hero" is on in its Page Settings.
 *
 * It is a real ordered list, so the sequence is meaningful to screen readers and search engines. On wide screens
 * every step sits on a single line joined by a rail; on phones the rail runs down the left side.
 */
export async function WorkflowStrip({ className }: { className?: string }) {
  const steps = await getWorkflowSteps();
  if (steps.length === 0) return null;

  return (
    <nav aria-label="Student journey" className={className}>
      <ol className="relative grid gap-y-5 md:gap-x-3 md:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]" style={{ "--steps": steps.length } as React.CSSProperties}>
        {/* The rail: vertical on phones, horizontal through the badge centres on wide screens. */}
        <span aria-hidden className="absolute top-8 bottom-8 left-8 w-0.5 -translate-x-1/2 bg-primary/20 md:hidden" />
        <span aria-hidden className="absolute top-8 right-[calc(50%/var(--steps))] left-[calc(50%/var(--steps))] hidden h-0.5 -translate-y-1/2 bg-primary/20 md:block" />
        {steps.map((step, index) => {
          const Icon = icons[step.icon];
          return (
            <li key={step.id} className="relative flex items-center gap-4 md:flex-col md:gap-3 md:text-center">
              <span
                className={cn(
                  "relative grid size-16 shrink-0 place-items-center rounded-full ring-[6px] ring-[var(--ring-bg,var(--card))]",
                  step.highlight ? "bg-[#8E2A2A] text-white" : cn("text-primary", pastels[index % pastels.length]),
                )}
              >
                <Icon aria-hidden className="size-7" />
                <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-primary text-[0.6875rem] font-bold text-white tabular-nums">{index + 1}</span>
              </span>
              <span className={cn("text-base leading-snug font-bold", step.highlight ? "text-eit-brick" : "text-primary")}>{step.label}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
