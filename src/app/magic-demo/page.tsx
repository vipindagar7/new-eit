import type { Metadata } from "next";
import { Atom, BookOpen, Cpu, GraduationCap, Network, Rocket, Wrench } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import {
  AnimatedGradientText, BlurFade, BorderBeam, DotPattern, Meteors, NumberTicker, OrbitingCircles, Particles, Ripple, ShimmerButton, WordRotate,
} from "@/components/magic";
import { BeamDemo } from "./BeamDemo";

/** A gallery of the animated components in src/components/magic, for checking them by eye. Not linked from the site and never indexed. */
export const metadata: Metadata = { title: "Magic components", robots: { index: false, follow: false } };

const Box = ({ title, note, children, className = "" }: { title: string; note: string; children: React.ReactNode; className?: string }) => (
  <BlurFade>
    <section className="space-y-3">
      <div>
        <h2 className="text-lg font-bold text-primary">{title}</h2>
        <p className="text-sm text-muted-foreground">{note}</p>
      </div>
      <div className={cn("relative overflow-hidden rounded-2xl border border-primary/10 bg-card", className)}>{children}</div>
    </section>
  </BlurFade>
);

const chip = "grid size-full place-items-center rounded-full border border-primary/15 bg-card text-primary shadow";

export default function Page() {
  return (
    <div className="bg-eit-surface py-16">
      <Container className="space-y-12">
        <header>
          <h1 className="text-4xl font-extrabold tracking-tight text-primary">
            Magic components <AnimatedGradientText>in motion</AnimatedGradientText>
          </h1>
          <p className="mt-2 text-lg text-primary/80">
            EIT builds <WordRotate words={["engineers", "managers", "researchers", "innovators"]} className="font-bold text-primary" /> for tomorrow.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-2">
          <Box title="Orbiting circles" note="Two rings turning opposite ways around a centre." className="grid h-[420px] place-items-center">
            <span className="z-10 grid size-20 place-items-center rounded-full bg-primary text-xl font-extrabold text-white">EIT</span>
            <OrbitingCircles radius={90} iconSize={40} duration={18} className="text-primary">
              <div className={chip}><Cpu className="size-5" /></div>
              <div className={chip}><Atom className="size-5" /></div>
              <div className={chip}><Wrench className="size-5" /></div>
            </OrbitingCircles>
            <OrbitingCircles radius={160} iconSize={44} duration={28} reverse className="text-primary">
              <div className={chip}><BookOpen className="size-5" /></div>
              <div className={chip}><Network className="size-5" /></div>
              <div className={chip}><Rocket className="size-5" /></div>
              <div className={chip}><GraduationCap className="size-5" /></div>
              <div className={chip}><Cpu className="size-5" /></div>
            </OrbitingCircles>
          </Box>

          <Box title="Animated beam" note="Light travelling between connected nodes." className="grid h-[420px] place-items-center">
            <BeamDemo />
          </Box>

          <Box title="Border beam" note="A streak running round the edge of a card." className="grid h-64 place-items-center p-8">
            <div className="relative grid h-40 w-80 place-items-center rounded-2xl bg-eit-surface text-xl font-bold text-primary">
              NAAC A Grade
              <BorderBeam size={120} duration={7} />
              <BorderBeam size={120} duration={7} delay={3.5} colorFrom="#E79BB2" colorTo="#F3C4AA" />
            </div>
          </Box>

          <Box title="Shimmer button" note="A light sweeping round the button edge." className="grid h-64 place-items-center gap-4 p-8">
            <ShimmerButton background="#17324D">Apply now</ShimmerButton>
            <ShimmerButton background="#B4232A" shimmerColor="#FFD9B0" speed={4}>Admissions open</ShimmerButton>
          </Box>

          <Box title="Number ticker" note="Counts up the first time it scrolls into view." className="grid h-64 grid-cols-3 place-items-center p-8 text-center">
            {[
              { v: 95, s: "%", l: "Placement rate" },
              { v: 120, s: "+", l: "Recruiters" },
              { v: 18, s: "", l: "Years" },
            ].map((x) => (
              <div key={x.l}>
                <NumberTicker value={x.v} suffix={x.s} className="text-4xl font-extrabold text-primary" />
                <p className="mt-1 text-sm text-muted-foreground">{x.l}</p>
              </div>
            ))}
          </Box>

          <Box title="Particles" note="Drifting dots that lean away from the pointer." className="h-64 bg-primary text-white">
            <Particles quantity={90} color="#8EDCDD" />
            <p className="relative z-10 grid h-full place-items-center text-2xl font-bold">Move the pointer here</p>
          </Box>

          <Box title="Meteors" note="Streaks falling across a dark panel." className="h-64 bg-primary text-white/80">
            <Meteors number={20} />
            <p className="relative z-10 grid h-full place-items-center text-2xl font-bold text-white">Centres of Excellence</p>
          </Box>

          <Box title="Ripple" note="Rings swelling from the middle." className="h-64">
            <Ripple />
            <p className="relative z-10 grid h-full place-items-center text-2xl font-bold text-primary">Ripple</p>
          </Box>

          <Box title="Dot pattern" note="A quiet dotted backdrop." className="h-48">
            <DotPattern className="text-primary/25 [mask-image:radial-gradient(260px_circle_at_center,white,transparent)]" />
            <p className="relative z-10 grid h-full place-items-center text-2xl font-bold text-primary">Dot pattern</p>
          </Box>
        </div>
      </Container>
    </div>
  );
}
