import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { processSteps } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "How Commencement Engagement Works",
  description:
    "See how Voice Talent International prepares readers, coordinates names and logistics, and delivers professional name reading on ceremony day.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From first call to the last name on the list."
        lede="VTI’s process is designed to feel reassuring and operationally clear — so commencement coordinators know exactly how readers will be prepared, placed, and cued."
        image={{
          src: "/images/campus-hall.jpg",
          alt: "A formal university hall prepared for ceremony",
        }}
      />
      <Section tone="paper">
        <ol className="space-y-12">
          {processSteps.map((step) => (
            <Reveal key={step.number} as="li">
              <div className="grid gap-4 border-t border-navy/10 pt-8 md:grid-cols-12">
                <p className="font-display text-5xl text-orange md:col-span-2">
                  {step.number}
                </p>
                <div className="md:col-span-9">
                  <h2 className="display-md text-navy">{step.title}</h2>
                  <p className="mt-4 text-lg leading-8 text-ink/75">{step.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </>
  );
}
