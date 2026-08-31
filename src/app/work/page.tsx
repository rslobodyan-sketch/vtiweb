import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { VideoCard } from "@/components/ui/VideoCard";
import { featuredUniversities, videos } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

const categories = [
  {
    title: "University commencement",
    body: "Live name reading for university-wide ceremonies at public and private institutions.",
  },
  {
    title: "Live name reading",
    body: "On-stage reading of graduate names, including long, challenging, and international names.",
  },
  {
    title: "Recorded names",
    body: "Recorded name-reading and pre- or post-ceremony announcements for playback and distribution.",
  },
  {
    title: "Ceremony logistics",
    body: "Reader placement, sound, stage timing, and coordination with marshals, photography, and vendors.",
  },
  {
    title: "Specialized pronunciation",
    body: "Names from more than 100 countries, prepared for live delivery at scale.",
  },
];

export const metadata = buildMetadata({
  title: "Work & Ceremony Samples",
  description:
    "See and hear Voice Talent International in action — live commencement samples and a confirmed partial list of university clients.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Hear the work. See the institutions."
        lede="Live commencement samples from VTI’s public archive, and a confirmed partial list of institutions that have engaged the company. Additional examples can be shared directly."
        image={{
          src: "/images/ceremony-stage.jpg",
          alt: "A commencement stage during a university ceremony",
        }}
      />

      <Section tone="paper">
        <Reveal>
          <p className="eyebrow">Hear the work</p>
          <h2 className="display-md mt-5 text-navy">Selected ceremony samples</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/72">
            The voice is the service. These are existing ceremony samples from
            VTI’s public archive.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {videos.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>
      </Section>

      <Section tone="ivory">
        <Reveal>
          <p className="eyebrow">Experience categories</p>
          <h2 className="display-md mt-5 text-navy">The kinds of work VTI is engaged to do.</h2>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {categories.map((item) => (
            <article key={item.title} className="border-t border-navy/10 pt-5">
              <h3 className="font-display text-2xl text-navy">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink/72">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <Reveal>
          <p className="eyebrow">Confirmed institutions</p>
          <h2 className="display-md mt-5 text-navy">A selection from the public client list.</h2>
        </Reveal>
        <ul className="mt-10 columns-1 sm:columns-2">
          {featuredUniversities.map((name) => (
            <li
              key={name}
              className="break-inside-avoid border-t border-navy/10 py-3 font-display text-xl text-navy"
            >
              {name}
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
