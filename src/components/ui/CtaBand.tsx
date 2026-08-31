import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ctas, site } from "@/content/site";

type CtaBandProps = {
  title?: string;
  body?: string;
};

export function CtaBand({
  title = "Let’s make every name count.",
  body = "Planning a commencement ceremony? Tell us what you’re working on and we’ll help you plan the right approach.",
}: CtaBandProps) {
  return (
    <Section tone="navy-deep" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_80%_20%,rgba(196,92,20,0.22),transparent_55%)]"
      />
      <Reveal className="relative max-w-3xl">
        <p className="eyebrow">Begin the conversation</p>
        <h2 className="display-lg mt-5 text-balance">{title}</h2>
        <p className="mt-6 max-w-xl text-lg text-white/74">{body}</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button href={ctas.primary.href}>{ctas.primary.shortLabel}</Button>
          <a
            href={site.phone.href}
            className="text-sm font-semibold tracking-[0.14em] uppercase text-orange-soft hover:text-paper"
          >
            {site.phone.display}
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
