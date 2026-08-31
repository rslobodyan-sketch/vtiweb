import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Accessibility Statement",
  description:
    "Voice Talent International is working to keep this website usable with keyboard navigation, captions, and assistive technology.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Access"
        title="Accessibility statement"
        lede="Voice Talent International, LLC is continuously working to improve the accessibility of this website."
      />
      <Section tone="paper" width="narrow" className="text-base leading-8 text-ink/80">
        <p>
          This site is built with semantic HTML, labeled form fields, visible
          keyboard focus, and respect for reduced-motion preferences. Embedded
          ceremony videos are hosted on YouTube; most VTI video content includes
          captions, and YouTube provides its own caption and volume controls.
        </p>
        <h2 className="display-md mt-12 text-navy">Helpful browser tools</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          <li>Use the keyboard to move through links, buttons, and form fields.</li>
          <li>Increase text size or magnify the screen in your browser or operating system.</li>
          <li>Change contrast, pointer size, or have pages read aloud using system accessibility settings.</li>
          <li>Use speech-recognition software if you prefer voice control.</li>
        </ul>
        <p className="mt-8">
          If these options do not meet your needs, contact the office at{" "}
          <a className="text-navy underline" href={site.phone.href}>
            {site.phone.display}
          </a>{" "}
          or {site.email} for assistance.
        </p>
      </Section>
    </>
  );
}
