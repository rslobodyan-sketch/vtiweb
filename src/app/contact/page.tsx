import { InquiryForm } from "@/components/contact/InquiryForm";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Request a Commencement Consultation",
  description:
    "Contact Voice Talent International to plan professional name reading and commencement support for your university ceremony.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about the ceremony you are planning."
        lede="Share the institution, the date, and the scale of the day. Chester and the VTI team will help you determine the right reader plan."
      />
      <Section tone="ivory">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="display-md text-navy">A conversation, not a ticket form.</h2>
            <p className="mt-5 text-lg leading-8 text-ink/75">
              Headquarters are in Southern California. Ceremony support is
              provided nationwide.
            </p>
            <dl className="mt-8 space-y-5 text-base">
              <div>
                <dt className="text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-orange">
                  Office
                </dt>
                <dd className="mt-1">
                  <a href={site.phone.href} className="text-navy hover:text-orange">
                    {site.phone.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-orange">
                  Founder
                </dt>
                <dd className="mt-1">
                  {site.founder.name}
                  <br />
                  <a href={`mailto:${site.email}`} className="text-navy hover:text-orange">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-orange">
                  Mail
                </dt>
                <dd className="mt-1 text-ink/75">
                  {site.legalName}
                  <br />
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city}, {site.address.region} {site.address.postalCode}
                </dd>
              </div>
            </dl>
          </Reveal>
          <div className="lg:col-span-8">
            <InquiryForm />
          </div>
        </div>
      </Section>
    </>
  );
}
