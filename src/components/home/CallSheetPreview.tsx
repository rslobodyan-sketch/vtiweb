import { sampleCallSheet } from "@/content/work-behind";
import { cn } from "@/lib/cn";

const fields = [
  { label: "Reader", value: sampleCallSheet.reader },
  { label: "Venue", value: sampleCallSheet.venue },
  { label: "Date", value: sampleCallSheet.date },
  { label: "Ceremony time", value: sampleCallSheet.time },
  { label: "Assignment", value: sampleCallSheet.assignment },
  { label: "Compensation", value: sampleCallSheet.compensation },
] as const;

export function CallSheetPreview({ className }: { className?: string }) {
  return (
    <article
      className={cn(
        "border border-navy/10 bg-paper text-ink shadow-[var(--shadow-lift)]",
        className,
      )}
    >
      <header className="flex items-start justify-between gap-4 border-b border-navy/10 bg-navy px-5 py-4 text-paper sm:px-6">
        <div>
          <p className="text-[0.62rem] font-semibold tracking-[0.2em] uppercase text-orange-soft">
            Voice Talent International
          </p>
          <p className="mt-2 font-display text-2xl tracking-[-0.03em] sm:text-3xl">
            {sampleCallSheet.event}
          </p>
          <p className="mt-1 text-sm text-white/65">{sampleCallSheet.institution}</p>
        </div>
        <p className="shrink-0 border border-orange/40 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-orange-soft">
          {sampleCallSheet.status}
        </p>
      </header>

      <p className="px-5 pt-4 text-[0.68rem] font-semibold tracking-[0.18em] uppercase text-stone sm:px-6">
        {sampleCallSheet.label}
      </p>

      <dl className="grid gap-px bg-navy/8 p-px sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.label} className="bg-paper px-5 py-4 sm:px-6">
            <dt className="text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-orange">
              {field.label}
            </dt>
            <dd className="mt-1.5 font-display text-xl tracking-[-0.02em] text-navy">
              {field.value}
            </dd>
          </div>
        ))}
      </dl>

      <footer className="flex items-center justify-between gap-4 border-t border-navy/10 px-5 py-3 text-[0.68rem] tracking-[0.12em] uppercase text-stone sm:px-6">
        <span>Call {sampleCallSheet.callTime}</span>
        <span>Status · {sampleCallSheet.status}</span>
      </footer>
    </article>
  );
}
