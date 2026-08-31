import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { clientUniversities } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Universities & Colleges",
  description:
    "A confirmed partial list of universities and colleges that have worked with Voice Talent International for professional commencement name reading.",
  path: "/universities",
});

export default function UniversitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Universities"
        title="Trusted by commencement teams at public and private institutions."
        lede="VTI works with large public university systems, private institutions, specialized colleges, and smaller departmental ceremonies. The list below is the confirmed partial client list from the current public website."
      />
      <Section tone="paper">
        <Reveal>
          <p className="eyebrow">Confirmed institutions</p>
          <h2 className="display-md mt-5 max-w-2xl text-navy">
            A published partial list from the work itself.
          </h2>
        </Reveal>
        <ul className="mt-12 columns-1 gap-x-16 sm:columns-2 lg:columns-3">
          {clientUniversities.map((name) => (
            <li
              key={name}
              className="break-inside-avoid border-t border-navy/10 py-3 font-display text-xl tracking-[-0.02em] text-navy"
            >
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-2xl text-sm leading-7 text-stone">
          Presented as published by VTI. It is not a claim that every
          institution is a current-year client.
        </p>
      </Section>
      <CtaBand title="Planning a university commencement?" />
    </>
  );
}
