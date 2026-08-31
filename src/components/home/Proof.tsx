import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { proofPoints } from "@/content/site";

export function Proof() {
  return (
    <Section tone="navy-deep">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-orange-soft">Experience, stated plainly</p>
        <h2 className="display-lg mt-5 text-balance">
          Proof points from the work itself.
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-12 lg:grid-cols-3">
        {proofPoints.map((point, index) => (
          <Reveal key={point.label} delay={index * 80}>
            <p className="font-display text-7xl tracking-[-0.05em] text-orange-soft sm:text-8xl">
              {point.value}
            </p>
            <h3 className="mt-4 text-[0.78rem] font-semibold tracking-[0.16em] uppercase">
              {point.label}
            </h3>
            <p className="mt-3 text-base leading-7 text-white/68">{point.detail}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
