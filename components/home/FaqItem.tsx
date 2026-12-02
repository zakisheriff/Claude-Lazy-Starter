"use client";

import { useId, useState } from "react";

/**
 * One question. The answer opens by easing its row height from 0fr to 1fr, so
 * it glides open and closed, and the plus turns into a minus as its upright
 * bar rotates down onto the crossbar. The answer stays in the markup while
 * closed, so search engines and Find in page still see it. No motion under
 * reduced motion.
 */
export function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left font-serif text-[21px] leading-snug text-ink"
        >
          {question}
          <span
            aria-hidden
            className="relative grid h-5 w-5 shrink-0 place-items-center text-ink-soft"
          >
            <span className="absolute h-[1.5px] w-3.5 rounded-full bg-current" />
            <span
              className={`absolute h-3.5 w-[1.5px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                open ? "rotate-90" : "rotate-0"
              }`}
            />
          </span>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="max-w-[720px] pb-7 font-serif text-[18px] leading-relaxed text-ink-soft">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
