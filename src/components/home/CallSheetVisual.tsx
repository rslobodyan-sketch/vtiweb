"use client";

import { useEffect, useRef } from "react";
import { callSheetDemo, callSheetSection } from "@/content/call-sheet";
import { cn } from "@/lib/cn";

function Field({
  label,
  delay,
  children,
  className,
}: {
  label: string;
  delay: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-sheet-field
      className={cn("call-sheet-field min-w-0", className)}
      style={{ "--sheet-delay": delay } as React.CSSProperties}
    >
      <p className="text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-orange">
        {label}
      </p>
      <div className="mt-2 text-navy">{children}</div>
    </div>
  );
}

export function CallSheetVisual({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      node.classList.add("is-settled");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-settled");
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("call-sheet-stage", className)}>
      <article
        className="call-sheet-visual relative bg-paper text-ink"
        aria-label={`${callSheetDemo.sampleLabel}: ${callSheetDemo.ceremony.event}`}
      >
        <div className="call-sheet-spine" aria-hidden />

        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-navy/10 px-5 py-5 sm:px-8 sm:py-6">
          <div>
            <p className="text-[0.62rem] font-semibold tracking-[0.22em] uppercase text-orange">
              {callSheetDemo.org}
            </p>
            <p className="mt-2 text-[0.68rem] font-semibold tracking-[0.18em] uppercase text-stone">
              {callSheetDemo.packet}
              <span className="mx-2 text-navy/20" aria-hidden>
                ·
              </span>
              {callSheetDemo.version}
            </p>
          </div>
          <p className="border border-navy/15 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-stone">
            {callSheetDemo.sampleLabel}
          </p>
        </header>

        <ol className="call-sheet-status flex flex-wrap items-center gap-x-3 gap-y-2 px-5 py-4 sm:px-8">
          {callSheetDemo.statuses.map((status, index) => {
            const current = status === callSheetDemo.currentStatus;
            return (
              <li key={status} className="flex items-center gap-3">
                {index > 0 ? (
                  <span className="text-navy/20" aria-hidden>
                    →
                  </span>
                ) : null}
                <span
                  className={cn(
                    "text-[0.62rem] font-semibold tracking-[0.16em] uppercase",
                    current
                      ? "call-sheet-status-current"
                      : status === "Assigned"
                        ? "call-sheet-status-initial"
                        : "text-navy/35",
                  )}
                >
                  {status}
                  {current ? <span className="sr-only"> (current)</span> : null}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="call-sheet-rule mx-5 sm:mx-8" aria-hidden />

        <div className="grid gap-8 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-9">
          <Field label="Ceremony" delay="260ms" className="lg:col-span-12">
            <p className="font-display text-4xl tracking-[-0.03em] sm:text-5xl">
              {callSheetDemo.ceremony.institution}
            </p>
            <p className="mt-2 text-lg text-ink/70">{callSheetDemo.ceremony.event}</p>
          </Field>

          <Field label="Date" delay="360ms" className="lg:col-span-4">
            <p className="font-display text-xl tracking-[-0.02em] sm:text-2xl">
              {callSheetDemo.date}
            </p>
          </Field>
          <Field label="Time" delay="360ms" className="lg:col-span-3">
            <p className="font-display text-xl tracking-[-0.02em] sm:text-2xl">
              {callSheetDemo.time}
            </p>
          </Field>
          <Field label="Location" delay="460ms" className="lg:col-span-5">
            <p className="font-display text-xl tracking-[-0.02em] sm:text-2xl">
              {callSheetDemo.location.venue}
            </p>
            <p className="mt-1 text-base text-ink/70">{callSheetDemo.location.city}</p>
          </Field>

          <Field label="Reader" delay="560ms" className="lg:col-span-7">
            <p className="font-display text-3xl tracking-[-0.03em] sm:text-4xl">
              {callSheetDemo.reader}
            </p>
          </Field>
          <Field label="Compensation" delay="640ms" className="lg:col-span-5">
            <p className="font-display text-3xl tracking-[-0.03em] sm:text-4xl">
              {callSheetDemo.compensation}
            </p>
          </Field>
        </div>

        <div
          data-sheet-field
          className="call-sheet-field border-t border-navy/10 px-5 py-6 sm:px-8"
          style={{ "--sheet-delay": "740ms" } as React.CSSProperties}
        >
          <p className="text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-stone">
            Logistics
          </p>
          <dl className="mt-5 grid gap-5 sm:grid-cols-3">
            {callSheetDemo.logistics.map((item) => (
              <div key={item.label} className="min-w-0 border-t border-navy/10 pt-3">
                <dt className="text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-orange">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-base leading-6 text-ink/75">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 border-t border-navy/10 pt-4">
            <p className="text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-orange">
              Ceremony notes
            </p>
            <p className="mt-2 max-w-2xl text-base leading-7 text-ink/75">
              {callSheetDemo.notes}
            </p>
          </div>
        </div>
      </article>

      <p className="call-sheet-coda mt-10 max-w-xl sm:mt-12">
        {callSheetSection.coda.map((line) => (
          <span
            key={line}
            className="block font-display text-2xl tracking-[-0.02em] text-navy sm:text-3xl"
          >
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}
