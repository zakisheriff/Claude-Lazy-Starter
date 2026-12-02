import { cn } from "@/lib/utils/cn";

/**
 * The 45 second vertical short, in a rounded phone shaped frame. Native
 * controls, no autoplay (it has sound, and this respects reduced motion), and
 * nothing downloads until the reader presses play; the poster stands in.
 */
export function ShortFilm({ className }: { className?: string }) {
  return (
    <figure className={cn("w-full", className)}>
      <div className="overflow-hidden rounded-[28px] border border-line bg-night shadow-[0_24px_60px_rgba(20,20,19,0.18)]">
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
        The short, in 45 seconds.
      </figcaption>
    </figure>
  );
}
