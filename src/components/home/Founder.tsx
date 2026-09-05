import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Founder() {
  return (
    <Section id="about" tone="paper">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="grid grid-cols-2 gap-3 lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden bg-ivory-deep">
            <Image
              src="/images/chester-headshot.png"
              alt="Chester Tadeja, founder of Voice Talent International"
              fill
              className="object-cover object-top"
              sizes="(min-width: 1024px) 20vw, 45vw"
            />
          </div>
          <div className="relative mt-10 aspect-[3/4] overflow-hidden bg-navy">
            <Image
              src="/images/chester-speaking.png"
              alt="Chester Tadeja speaking at a commencement ceremony"
              fill
              className="object-cover object-top"
              sizes="(min-width: 1024px) 20vw, 45vw"
            />
          </div>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow">Founder</p>
          <h2 className="display-lg mt-5 text-balance text-navy">
            Built on experience. Delivered personally.
          </h2>
          <p className="mt-6 text-lg leading-8 text-ink/78">
            Chester Tadeja founded Voice Talent International and remains the
            human expert behind the work. He brings more than 20 years of
            professional experience as a radio announcer, producer, and disc
            jockey in the Los Angeles market, along with voice production for
            major commercial brands including Nintendo, Procter & Gamble,
            Nestlé Foods, and the Campbell Soup Company.
          </p>
          <p className="mt-4 text-lg leading-8 text-ink/78">
            Before expanding nationwide commencement work, he spent several
            years as a university professor and secondary school teacher, and
            earned a doctorate in education from Pepperdine University. The
            result is a company that understands both the voice and the
            institution.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-block text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-navy hover:text-orange"
          >
            Read Chester’s story
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
