import { AdvantageBanner } from "@/components/advantage/AdvantageBanner";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { WhyEitCards } from "@/components/pages/WhyEitCards";
import { WhyEitList } from "@/components/pages/WhyEitList";
import { Button } from "@/components/ui/button";
import { whyEitSection } from "@/lib/data/home/whyEit";
import { getWhyEitPoints } from "@/lib/design-content";
import { SectionHeading } from "./SectionHeading";

/**
 * Why EIT: a heading row and a grid of colourful cards (WhyEitCards), CMS-managed from Why EIT Cards. The
 * home page shows six; the Why EIT page shows more behind "Show all".
 */
export async function WhyEitSection({ variant }: { variant?: string }) {
  const { eyebrow, title, description, action } = whyEitSection;
  const points = await getWhyEitPoints();

  return (
    <section data-scroll-section="why" className="overflow-x-clip bg-card py-16 lg:py-20">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} className="max-w-3xl" />
          <Button asChild size="lg" className="w-fit rounded-full">
            <Link href={action.href}>
              {action.label}
              <ArrowUpRight aria-hidden />
            </Link>
          </Button>
        </div>

        <div className="mt-8 lg:mt-10">{variant === "list" ? <WhyEitList points={points} /> : <WhyEitCards points={points} columns={3} />}</div>

        <AdvantageBanner className="mt-8 sm:p-7 lg:mt-10" />
      </Container>
    </section>
  );
}
