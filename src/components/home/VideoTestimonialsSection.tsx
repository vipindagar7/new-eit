import { Container } from "@/components/layout/Container";
import { VideoTestimonials } from "@/components/pages/VideoTestimonials";
import { videoTestimonials } from "@/data/students/testimonials";
import { SectionHeading } from "./SectionHeading";

/** Home: the video testimonials (YouTube Shorts and Instagram reels) as their own section after Voices. */
export function VideoTestimonialsSection() {
  if (!videoTestimonials || videoTestimonials.videos.length === 0) return null;
  return (
    <section data-scroll-section="video-testimonials" className="overflow-x-clip bg-eit-surface py-16 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <SectionHeading eyebrow="Voices of EIT" title={[videoTestimonials.title]} description={videoTestimonials.intro} />
          <VideoTestimonials videos={videoTestimonials.videos} />
        </div>
      </Container>
    </section>
  );
}
