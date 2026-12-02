import Reveal from "@/components/motion/Reveal";

/**
 * The 45 second vertical short, in a rounded phone shaped frame. Native
 * controls, no autoplay (it has sound, and this respects reduced motion), and
 * nothing downloads until the reader presses play; the poster stands in.
 */
export function ShortFilm() {
  return (
    <Reveal className="mx-auto mt-10 flex w-full max-w-[800px] flex-col items-center">
      <figure className="w-full max-w-[340px]">
        <div className="overflow-hidden rounded-[32px] border border-line bg-night shadow-[0_24px_60px_rgba(20,20,19,0.18)]">
          <video
            className="block aspect-[9/16] h-auto w-full bg-night"
            src="/lazy-starter-short.mp4"
            poster="/lazy-starter-short-poster.jpg"
            controls
            playsInline
            preload="none"
            width={720}
            height={1280}
            aria-label="Claude Lazy Starter in 45 seconds"
          />
        </div>
        <figcaption className="mt-4 text-center text-[15px] leading-relaxed text-ink-soft">
          The short version, in 45 seconds. Sound on.
        </figcaption>
      </figure>
    </Reveal>
  );
}
