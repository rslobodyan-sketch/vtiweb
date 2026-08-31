import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { whyVti } from "@/content/site";

export function WhyVti() {
  return (
    <Section tone="paper">
      <Reveal className="max-w-3xl">
        <p className="eyebrow">Why VTI</p>
        <h2 className="display-lg mt-5 text-balance text-navy">
          A specialist partner for the most public moment of the academic year.
        </h2>
      </Reveal>
      <ol className="mt-16 divide-y divide-navy/10 border-y border-navy/10">
        {whyVti.map((item, index) => (
          <Reveal key={item.title} delay={index * 50} as="li">
            <div className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline">
              <p className="font-display text-sm tracking-[0.16em] text-orange md:col-span-2">
                0{index + 1}
              </p>
              <h3 className="font-display text-3xl tracking-[-0.03em] text-navy md:col-span-3">
                {item.title}
              </h3>
              <p className="text-base leading-7 text-ink/75 md:col-span-7 md:text-lg">
                {item.body}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
