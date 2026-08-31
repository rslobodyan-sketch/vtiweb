import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { faqs } from "@/content/faq";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Commencement FAQ",
  description:
    "Answers from Voice Talent International on pricing, inclusions, references, insurance, stage coordination, and how to get in touch.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="What commencement teams ask before they hire."
        lede="These answers come from VTI’s existing public FAQ. They cover pricing, what is included, references, insurance, and how readers work with your stage team."
      />
      <Section tone="paper" width="narrow">
        <FaqList items={faqs} />
      </Section>
      <CtaBand />
    </>
  );
}
