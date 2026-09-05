import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { processSteps } from "@/content/site";

export function Process() {
  return (
    <Section id="how-it-works" tone="ivory">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow">The VTI process</p>
          <h2 className="display-lg mt-5 text-balance text-navy">
            Simple enough to trust. Thorough enough for commencement day.
          </h2>
        </div>
        <Link
          href="/how-it-works"
          className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-navy hover:text-orange"
        >
          See how it works
        </Link>
      </Reveal>
      <ol className="mt-16 grid gap-10 md:grid-cols-2 xl:grid-cols-5">
        {processSteps.map((step, index) => (
          <Reveal key={step.number} delay={index * 60} as="li">
            <p className="font-display text-4xl text-orange">{step.number}</p>
            <h3 className="mt-4 font-display text-2xl tracking-[-0.02em] text-navy">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-ink/72 sm:text-base">
              {step.body}
            </p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
