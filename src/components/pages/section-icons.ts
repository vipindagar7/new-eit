import {
  BadgeCheck,
  BarChart3,
  BookOpen,
  Eye,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  MessageSquareText,
  Newspaper,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { SectionIconKey } from "@/types/data/departments/departments";

/** Icon per department-section key, so the data file stays free of React components. */
export const sectionIcons: Record<SectionIconKey, LucideIcon> = {
  message: MessageSquareText,
  vision: Eye,
  target: Target,
  check: BadgeCheck,
  faculty: Users,
  dqac: ShieldCheck,
  labs: FlaskConical,
  magazines: BookOpen,
  newsletter: Newspaper,
  teaching: GraduationCap,
  innovation: Lightbulb,
  placement: BarChart3,
};
