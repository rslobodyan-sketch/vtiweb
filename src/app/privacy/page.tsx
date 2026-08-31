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
        lede="This policy describes how Voice Talent International, LLC collects and uses information on this marketing website. It is written for the new site and should be reviewed by counsel before public launch."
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
          name, university or organization, email, phone, ceremony date,
          estimated graduate count, services requested, and your message.
        </p>
        <p className="mt-4">
          The site may also collect limited technical information automatically,
          such as browser type, general location derived from IP address, pages
          viewed, and referring URL, through standard server logs or analytics
          if enabled.
        </p>
        <h2 className="display-md mt-12 text-navy">How we use information</h2>
        <p className="mt-4">
          We use inquiry information to respond to your request, discuss
          services, and keep records of commencement conversations. We do not
          sell personal information. We may share information with service
          providers who help us operate email, hosting, or form delivery, or
          when required by law.
        </p>
        <h2 className="display-md mt-12 text-navy">Children</h2>
        <p className="mt-4">
          This website is intended for university administrators and related
          professionals. It is not directed to children under 18, and we do not
          knowingly collect information from children.
        </p>
        <h2 className="display-md mt-12 text-navy">California privacy rights</h2>
        <p className="mt-4">
          California residents may contact us at {site.email} with questions
          about personal information. Please allow up to 30 days for a response.
        </p>
        <h2 className="display-md mt-12 text-navy">Contact</h2>
        <p className="mt-4">
          Questions about this policy: {site.email} or {site.phone.display}.
          Mail: {site.legalName}, {site.address.line1}, {site.address.line2},{" "}
          {site.address.city}, {site.address.region} {site.address.postalCode}.
        </p>
        <p className="mt-8 text-sm text-stone">
          Content placeholder: counsel review of this policy, cookie/analytics
          choices, and any payment-processor language if online payments are
          later added.
        </p>
      </Section>
    </>
  );
}
