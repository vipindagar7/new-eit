import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { home } from "@/data/data.js";
import { publicFileExists } from "@/lib/public-files";

/** The Chairman's quote band: shown on the home page right after the About section. Text lives in content/home/chairman-quote. */
export function ChairmanQuoteSection() {
  const q = home.chairmanQuote;
  const hasPhoto = publicFileExists(q.photo.src);
  return (
    <section data-scroll-section="chairman-quote" className="overflow-x-clip bg-primary py-16 text-primary-foreground lg:py-20">
      <Container>
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,15rem)_1fr] lg:gap-14" data-anim="fade-up">
          <div className="mx-auto w-44 sm:w-52 lg:w-full">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-white/10 ring-1 ring-white/20">
              {hasPhoto ? (
                <Image src={q.photo.src} alt={q.photo.alt} fill sizes="(min-width: 1024px) 240px, 208px" className="object-cover object-top" />
              ) : (
                <span className="grid size-full place-items-center text-4xl font-bold">PA</span>
              )}
            </div>
          </div>
          <figure>
            <Quote aria-hidden className="size-10 text-eit-butter" />
            <blockquote className="mt-4 text-[clamp(1.15rem,2.1vw,1.6rem)] leading-relaxed font-medium">“{q.quote}”</blockquote>
            <figcaption className="mt-6">
              <span className="block text-lg font-bold">{q.name}</span>
              <span className="block text-sm text-primary-foreground/75">{q.designation}</span>
            </figcaption>
            <Link href={q.action.href} className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-white/90">
              {q.action.label}
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </figure>
        </div>
      </Container>
    </section>
  );
}
