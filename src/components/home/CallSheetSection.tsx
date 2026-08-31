import { CallSheetVisual } from "@/components/home/CallSheetVisual";
import { OperationsGlimpse } from "@/components/home/OperationsGlimpse";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { callSheetSection } from "@/content/call-sheet";

export function CallSheetSection() {
  return (
    <Section id="behind-the-ceremony" tone="ivory" width="default">
      <Reveal className="max-w-2xl">
        <p className="eyebrow">{callSheetSection.kicker}</p>
        <h2 className="display-lg mt-5 text-balance text-navy">
          {callSheetSection.title}
        </h2>
        <p className="mt-5 text-lg leading-8 text-ink/72">{callSheetSection.body}</p>
      </Reveal>

      <p
        className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-navy/40"
        aria-hidden
      >
        {callSheetSection.chain.map((item, index) => (
          <span key={item} className="inline-flex items-center gap-2.5">
            {index > 0 ? <span className="font-sans font-normal text-navy/20">↓</span> : null}
            <span className={item === "Call sheet" ? "text-orange" : undefined}>{item}</span>
          </span>
        ))}
      </p>

      <CallSheetVisual className="mt-12 sm:mt-14" />
      <OperationsGlimpse />
    </Section>
  );
}
