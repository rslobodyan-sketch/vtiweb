import Image from "next/image";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Chester Tadeja & VTI",
  description:
    "Meet Chester Tadeja, founder of Voice Talent International — a professional name-reading company built on broadcasting, education, and nationwide commencement work.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About VTI"
        title="A founder-led specialist company, not a staffing marketplace."
        lede="Voice Talent International was built by Chester Tadeja to bring professional voice, academic understanding, and ceremony discipline to university commencement."
        image={{
          src: "/images/chester-speaking.png",
          alt: "Chester Tadeja at a commencement ceremony",
        }}
      />

      <Section tone="ivory">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="relative aspect-[3/4] overflow-hidden bg-ivory-deep lg:col-span-5">
            <Image
              src="/images/chester-headshot.png"
              alt="Portrait of Chester Tadeja, founder of Voice Talent International"
              fill
              className="object-cover object-top"
              sizes="(min-width: 1024px) 35vw, 100vw"
            />
          </Reveal>
          <Reveal delay={80} className="prose-vti lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">Chester Tadeja</p>
            <h2 className="display-md mt-5 text-navy">Founder. Reader. Educator.</h2>
            <p className="mt-6 text-lg leading-8 text-ink/78">
              Chester is a seasoned professional with more than 20 years of
              experience in voice acting, voice recording, and voice production.
              He has lent his vocal talents to major commercial brands including
              Nintendo, Procter & Gamble, Nestlé Foods, and the Campbell Soup
              Company.
            </p>
            <p className="mt-4 text-lg leading-8 text-ink/78">
              He has worked as a professional radio announcer, producer, and
              disc jockey in the Los Angeles market, and holds memberships in
              the National Broadcasters Association and the Community
              Broadcasters Association.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="display-md text-navy">
              From Southern California to commencements nationwide.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-8 text-ink/78">
              Chester’s live name-reading work began in Southern California and
              has expanded nationwide. He and his team provide professional name
              reading for university-wide commencement ceremonies as well as
              smaller department convocations and celebrations.
            </p>
            <p className="mt-4 text-lg leading-8 text-ink/78">
              In addition to his work in media, Chester spent several years as a
              university professor and secondary school teacher before earning
              his doctorate in education from Pepperdine University. That
              academic background is part of why VTI treats commencement as an
              institutional responsibility, not a performance booking.
            </p>
            <p className="mt-4 text-lg leading-8 text-ink/78">
              In his free time, he enjoys traveling and recreational ping pong.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="navy">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-orange-soft">The company philosophy</p>
          <h2 className="display-lg mt-5">Accuracy is a form of respect.</h2>
          <p className="mt-6 text-lg leading-8 text-white/74">
            Every graduate has one moment when the institution says their name
            in public. VTI’s work is to make that moment correct, composed, and
            worthy of the years that preceded it. That requires human expertise,
            preparation, and operational coordination — not a generic voice-over
            assignment.
          </p>
          <p className="mt-6 text-sm text-white/50">{site.hoursNote}</p>
        </Reveal>
      </Section>
      <CtaBand />
    </>
  );
}
