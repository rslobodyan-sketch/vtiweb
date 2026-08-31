import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const needs = [
  "Pronounced accurately",
  "Delivered confidently",
  "Handled at scale",
  "Managed professionally",
  "Coordinated with ceremony operations",
];

export function Problem() {
  return (
    <Section tone="ivory" className="overflow-hidden">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow">Why the moment matters</p>
          <h2 className="display-lg mt-5 text-balance text-navy">
            A name, spoken once, becomes the memory of the day.
          </h2>
          <p className="mt-6 text-lg leading-8 text-ink/78">
            Commencement is one of the most important moments in a student’s
            academic journey. Families have traveled. Faculty are on stage.
            The graduate is waiting to hear their own name spoken correctly,
            clearly, and with the dignity the occasion requires.
          </p>
          <p className="mt-4 text-lg leading-8 text-ink/78">
            VTI exists to make that part of commencement dependable — accurate
            at scale, composed under pressure, and coordinated with the rest
            of the ceremony.
          </p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-navy">
            <Image
              src="/images/graduates.jpg"
              alt="Graduates in academic regalia during commencement"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </Reveal>
      </div>
      <Reveal className="mt-16 grid gap-px bg-navy/10 sm:grid-cols-2 lg:grid-cols-5">
        {needs.map((need) => (
          <p
            key={need}
            className="bg-ivory px-5 py-6 font-display text-xl tracking-[-0.02em] text-navy"
          >
            {need}
          </p>
        ))}
      </Reveal>
    </Section>
  );
}
