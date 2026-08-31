import { faqs, type FaqItem } from "@/content/faq";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function FaqList({
  items = faqs,
  className,
}: {
  items?: readonly FaqItem[];
  className?: string;
}) {
  return (
    <div className={cn("divide-y divide-navy/10 border-y border-navy/10", className)}>
      {items.map((item, index) => (
        <Reveal key={item.question} delay={index * 40} as="article">
          <details className="group py-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left text-xl text-navy marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="font-display text-[1.35rem] leading-snug tracking-[-0.02em] sm:text-[1.55rem]">
                {item.question}
              </span>
              <span
                aria-hidden
                className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-navy/15 text-orange transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-4 max-w-3xl text-base leading-7 text-ink/80 sm:text-lg">
              {item.answer}
            </p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
