import { Reveal } from "@/components/ui/Reveal";
import { operationsGlimpse } from "@/content/call-sheet";

export function OperationsGlimpse() {
  return (
    <Reveal className="mt-16 sm:mt-20">
      <p className="eyebrow">{operationsGlimpse.kicker}</p>
      <h3 className="display-md mt-5 max-w-xl text-balance text-navy">
        {operationsGlimpse.title}
      </h3>

      <article
        className="mt-10 border border-navy/10 bg-navy-deep text-paper"
        aria-label={`${operationsGlimpse.label}: ${operationsGlimpse.event}`}
      >
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[0.62rem] font-semibold tracking-[0.2em] uppercase text-orange-soft">
              {operationsGlimpse.kicker}
            </p>
            <p className="mt-2 font-display text-xl tracking-[-0.02em]">
              {operationsGlimpse.product}
            </p>
          </div>
          <p className="border border-white/15 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-white/55">
            {operationsGlimpse.label}
          </p>
        </header>

        <div className="grid gap-8 px-5 py-6 sm:grid-cols-12 sm:px-6 sm:py-7">
          <div className="sm:col-span-7">
            <p className="font-display text-3xl tracking-[-0.03em] sm:text-4xl">
              {operationsGlimpse.institution}
            </p>
            <p className="mt-1 text-base text-white/65">{operationsGlimpse.event}</p>
            <p className="mt-4 text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-white/45">
              {operationsGlimpse.date}
              <span className="mx-2 text-white/20" aria-hidden>
                ·
              </span>
              {operationsGlimpse.time}
            </p>
          </div>

          <div className="sm:col-span-5">
            <p className="text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-orange-soft">
              Reader assignment
            </p>
            <p className="mt-2 font-display text-2xl tracking-[-0.02em]">
              {operationsGlimpse.reader}
            </p>
            <p className="mt-1 text-sm text-white/60">{operationsGlimpse.role}</p>
            <p className="mt-3 font-display text-xl">{operationsGlimpse.compensation}</p>
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-4 sm:px-6">
          <p className="text-[0.62rem] font-semibold tracking-[0.16em] uppercase">
            <span className="text-white/45">{operationsGlimpse.callSheet}</span>
            <span className="mx-2 text-white/20" aria-hidden>
              ·
            </span>
            <span className="text-orange-soft">{operationsGlimpse.status}</span>
          </p>
          <p className="text-[0.62rem] font-semibold tracking-[0.14em] uppercase text-white/40">
            {operationsGlimpse.logistics.join(" · ")}
          </p>
        </footer>
      </article>
    </Reveal>
  );
}
