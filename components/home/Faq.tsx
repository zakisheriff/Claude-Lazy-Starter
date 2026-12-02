import Reveal from "@/components/motion/Reveal";
import { faq } from "@/content/faq";
import { ArticleSection } from "./Article";
import { FaqItem } from "./FaqItem";

/**
 * Questions, as an accessible accordion (buttons with aria-expanded) whose
 * answers glide open. The same copy feeds the FAQPage schema.
 */
export function Faq() {
  return (
    <ArticleSection id="questions" title="Questions">
      <div className="mx-auto mt-12 w-full max-w-[800px] border-t border-line-strong">
        {faq.map((item, i) => (
          <Reveal as="div" key={item.question} delay={i * 0.03}>
            <FaqItem question={item.question} answer={item.answer} />
          </Reveal>
        ))}
      </div>
    </ArticleSection>
  );
}
