import type React from "react";
import { Container } from "@/components/layout/Container";
import { VideoTestimonials } from "@/components/pages/VideoTestimonials";
import { BrandMark } from "@/components/layout/BrandMark";
import { videoTestimonials } from "@/lib/data/students/testimonials";
import { storiesSection } from "@/lib/data/home/stories";

/** Home: the student videos (YouTube Shorts and Instagram reels) with a short heading (eyebrow, title, intro from src/data/students/video-testimonials.js). */
export function VideoTestimonialsSection() {
  if (!videoTestimonials || videoTestimonials.videos.length === 0) return null;
  return (
    <section
      data-scroll-section="video-testimonials"
      className="overflow-x-clip bg-eit-surface py-16 lg:py-24"
    >
      <Container>
        {/* On big screens the cards are sized so the heading, the four videos and the reel links fit one screen. */}
        <div
          className="mx-auto lg:max-w-(--vt-max)"
          style={
            {
              "--vt-max":
                "max(36rem, min(100%, calc((100svh - 27rem) * 2.25 + 3rem)))",
            } as React.CSSProperties
          }
        >
          <div className="mb-8 max-w-3xl">
            <p
              data-anim="heading"
              className="mb-5 flex items-center gap-3 text-sm font-semibold text-primary/75"
            >
              <BrandMark className="size-6" />
              {storiesSection.eyebrow}
            </p>
            <h2
              data-anim="heading"
              className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.02] font-extrabold tracking-[-0.04em] text-primary"
            >
              {videoTestimonials.title}
            </h2>
            {videoTestimonials.intro && (
              <p
                data-anim="heading"
                className="mt-5 text-base leading-relaxed lg:text-lg text-muted-foreground"
              >
                {videoTestimonials.intro}
              </p>
            )}
          </div>
          <VideoTestimonials videos={videoTestimonials.videos} />
        </div>
      </Container>
    </section>
  );
}
