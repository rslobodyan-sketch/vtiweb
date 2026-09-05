import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { featuredUniversities } from "@/content/site";

export function Clients() {
  return (
    <Section id="universities" tone="ivory">
      <Reveal className="max-w-3xl">
        <p className="eyebrow">Trusted where the moment matters</p>
        <h2 className="display-lg mt-5 text-balance text-navy">
          Universities and colleges that have entrusted VTI with commencement.
        </h2>
        <p className="mt-5 text-lg leading-8 text-ink/72">
          A confirmed partial client list from VTI’s published materials.
        </p>
      </Reveal>
      <ul className="mt-12 columns-1 gap-x-16 sm:columns-2 lg:columns-3">
        {featuredUniversities.map((name) => (
          <li
            key={name}
            className="break-inside-avoid border-t border-navy/10 py-4 font-display text-2xl tracking-[-0.02em] text-navy"
          >
            {name}
          </li>
        ))}
      </ul>
      <Link
        href="/universities"
        className="mt-10 inline-block text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-navy hover:text-orange"
      >
        See the complete list
      </Link>
      <p className="mt-6 max-w-2xl text-sm leading-7 text-stone">
        Not a claim that every institution is a current-year client.
      </p>
    </Section>
  );
}
