import Link from "next/link";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { faqs } from "@/content/faq";

export function FaqPreview() {
  return (
    <Section id="faq" tone="paper">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow">Questions commencement teams ask</p>
          <h2 className="display-lg mt-5 text-balance text-navy">
            Pricing, inclusions, insurance, and how the day works.
          </h2>
        </div>
        <Link
          href="/faq"
          className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-navy hover:text-orange"
        >
          View all FAQs
        </Link>
      </Reveal>
      <FaqList items={faqs.slice(0, 4)} className="mt-12" />
    </Section>
  );
}
