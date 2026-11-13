import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${site.legalName} collects and uses information submitted through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        lede="This policy describes how Voice Talent International, LLC collects and uses information submitted through this marketing website."
      />
      <Section tone="paper" width="narrow" className="prose-vti text-base leading-8 text-ink/80">
        <p>
          Voice Talent International, LLC (“VTI,” “we,” “us”) operates this
          website to describe professional commencement services and to receive
          inquiries from universities and related organizations.
        </p>
        <h2 className="display-md mt-12 text-navy">Information we collect</h2>
        <p className="mt-4">
          You may browse the site without submitting personal information. If
          you use the consultation form, we collect the details you provide:
          first and last name, role or title, university or organization,
          email, phone, expected ceremony date, venue or city, estimated
          graduate count, event type, services requested, and your message.
        </p>
        <p className="mt-4">
          The website may also receive limited technical information that is
          typical of hosting a public site, such as the page requested and
          general connection details used to deliver the page.
        </p>
        <h2 className="display-md mt-12 text-navy">How we use information</h2>
        <p className="mt-4">
          Inquiry information is received by VTI so the team can review the
          request and follow up about commencement services. Records of those
          conversations may be kept for that purpose. We do not sell personal
          information.
        </p>
        <p className="mt-4">
          Consultation inquiries are stored as records so they can be reviewed
          even if email delivery fails. When email delivery is configured, VTI
          receives a notification and the visitor receives an acknowledgement.
          The website does not automatically place inquiries into a client
          portal or operations system.
        </p>
        <h2 className="display-md mt-12 text-navy">Children</h2>
        <p className="mt-4">
          This website is intended for university administrators and related
          professionals. It is not directed to children under 18, and we do not
          knowingly collect information from children.
        </p>
        <h2 className="display-md mt-12 text-navy">Contact</h2>
        <p className="mt-4">
          Questions about this policy or information you have submitted:{" "}
          {site.email} or {site.phone.display}. Mail: {site.legalName},{" "}
          {site.address.line1}, {site.address.line2}, {site.address.city},{" "}
          {site.address.region} {site.address.postalCode}.
        </p>
      </Section>
    </>
  );
}
