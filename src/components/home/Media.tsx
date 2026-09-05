import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { VideoCard } from "@/components/ui/VideoCard";
import { videos } from "@/content/site";

export function Media() {
  return (
    <Section id="work" tone="paper">
      <Reveal className="max-w-2xl">
        <p className="eyebrow">Hear VTI in action</p>
        <h2 className="display-lg mt-5 text-balance text-navy">
          Selected live reading samples from the work archive.
        </h2>
        <p className="mt-5 text-lg leading-8 text-ink/72">
          These are selected ceremony samples from VTI’s public work archive.
          Additional examples from large university systems and smaller
          departmental celebrations are available on request.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        {videos.map((video, index) => (
          <Reveal key={video.id} delay={index * 80}>
            <VideoCard {...video} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
