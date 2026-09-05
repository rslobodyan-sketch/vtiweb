import { InquiryForm } from "@/components/contact/InquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export function ContactSection() {
  return (
    <Section id="contact" tone="ivory">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">Begin the conversation</p>
          <h2 className="display-lg mt-5 text-balance text-navy">
            Tell us about the ceremony.
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink/72">
            Share the institution, the date, and the scale of the day. The
            inquiry is received by Voice Talent and reviewed by the team.
          </p>
          <a
            href={site.phone.href}
            className="mt-8 inline-block text-sm font-semibold tracking-[0.14em] uppercase text-navy hover:text-orange"
          >
            {site.phone.display}
          </a>
        </Reveal>
        <div className="lg:col-span-8">
          <InquiryForm />
        </div>
      </div>
    </Section>
  );
}
