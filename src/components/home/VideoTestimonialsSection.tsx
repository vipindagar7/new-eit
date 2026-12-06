import { Container } from "@/components/layout/Container";
import { VideoTestimonials } from "@/components/pages/VideoTestimonials";
import { videoTestimonials } from "@/lib/data/students/testimonials";

/** Home: the student videos (YouTube Shorts and Instagram reels) after Voices — videos only, no heading text. */
export function VideoTestimonialsSection() {
  if (!videoTestimonials || videoTestimonials.videos.length === 0) return null;
  return (
    <section data-scroll-section="video-testimonials" className="overflow-x-clip bg-eit-surface py-16 lg:py-24">
      <Container>
        <VideoTestimonials videos={videoTestimonials.videos} />
      </Container>
    </section>
  );
}
