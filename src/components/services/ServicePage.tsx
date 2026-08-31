import Image from "next/image";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { faqs } from "@/content/faq";
import type { Service } from "@/content/services";
import { proofPoints } from "@/content/site";

const relatedFaqs = faqs.filter((item) =>
  /included|examples|stage|insurance|services/i.test(item.question),
);

export function ServicePage({ service }: { service: Service }) {
  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.hero}
        lede={service.summary}
        image={service.image}
      />

      <Section tone="ivory">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">The need</p>
            <h2 className="display-md mt-5 text-navy">Why this part of commencement is easy to underestimate.</h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-8 text-ink/78">{service.problem}</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">What VTI provides</p>
            <h2 className="display-md mt-5 text-navy">{service.title}</h2>
            <p className="mt-6 text-lg leading-8 text-ink/78">{service.offer}</p>
            <ul className="mt-8 space-y-3">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="border-l-2 border-orange pl-4 text-navy">
                  {benefit}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="relative aspect-[4/5] overflow-hidden bg-navy lg:col-span-5 lg:col-start-8">
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 35vw, 100vw"
            />
          </Reveal>
        </div>
      </Section>

      <Section tone="ivory">
        <Reveal>
          <p className="eyebrow">How it works</p>
          <h2 className="display-md mt-5 max-w-2xl text-navy">
            A clear path from first conversation to ceremony day.
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-8 md:grid-cols-2">
          {service.how.map((step, index) => (
            <Reveal key={step} delay={index * 60} as="li">
              <p className="font-display text-4xl text-orange">0{index + 1}</p>
              <p className="mt-3 text-lg leading-8 text-ink/78">{step}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="navy">
        <div className="grid gap-10 lg:grid-cols-3">
          {proofPoints.map((point) => (
            <div key={point.label}>
              <p className="font-display text-6xl text-orange-soft">{point.value}</p>
              <p className="mt-3 text-[0.75rem] font-semibold tracking-[0.16em] uppercase">
                {point.label}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <Reveal>
          <p className="eyebrow">Questions</p>
          <h2 className="display-md mt-5 text-navy">What commencement teams usually ask.</h2>
        </Reveal>
        <FaqList items={relatedFaqs} className="mt-10" />
      </Section>

      <CtaBand />
    </>
  );
}
