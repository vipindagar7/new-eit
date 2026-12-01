"use client";

import { useRef } from "react";
import { BookOpen, Briefcase, Cpu, GraduationCap, Users } from "lucide-react";
import { AnimatedBeam } from "@/components/magic";

const Node = ({ innerRef, children, big }: { innerRef: React.RefObject<HTMLDivElement | null>; children: React.ReactNode; big?: boolean }) => (
  <div ref={innerRef} className={`z-10 grid place-items-center rounded-full border border-primary/15 bg-card shadow-md ${big ? "size-20" : "size-14"}`}>
    {children}
  </div>
);

/** Learners and teaching flowing through EIT to careers: a demo of AnimatedBeam. */
export function BeamDemo() {
  const container = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const out1 = useRef<HTMLDivElement>(null);
  const out2 = useRef<HTMLDivElement>(null);

  return (
    <div ref={container} className="relative mx-auto flex h-80 w-full max-w-xl items-center justify-between px-4">
      <div className="flex flex-col gap-6">
        <Node innerRef={a}><GraduationCap className="size-6" /></Node>
        <Node innerRef={b}><BookOpen className="size-6" /></Node>
        <Node innerRef={c}><Users className="size-6" /></Node>
      </div>
      <Node innerRef={hub} big><Cpu className="size-9" /></Node>
      <div className="flex flex-col gap-24">
        <Node innerRef={out1}><Briefcase className="size-6" /></Node>
        <Node innerRef={out2}><Cpu className="size-6" /></Node>
      </div>
      <AnimatedBeam containerRef={container} fromRef={a} toRef={hub} curvature={-40} />
      <AnimatedBeam containerRef={container} fromRef={b} toRef={hub} delay={0.4} />
      <AnimatedBeam containerRef={container} fromRef={c} toRef={hub} curvature={40} delay={0.8} />
      <AnimatedBeam containerRef={container} fromRef={hub} toRef={out1} curvature={-30} delay={1.2} reverse />
      <AnimatedBeam containerRef={container} fromRef={hub} toRef={out2} curvature={30} delay={1.6} reverse />
    </div>
  );
}
