import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";

const frames = [
  {
    src: "/images/ceremony-audience.jpg",
    alt: "A commencement audience filling a large hall",
    caption: "The room",
    className: "md:col-span-7 aspect-[16/10]",
  },
  {
    src: "/images/outdoor-ceremony.jpg",
    alt: "Graduates gathered for an outdoor commencement ceremony",
    caption: "The stage",
    className: "md:col-span-5 aspect-[4/5] md:aspect-auto",
  },
  {
    src: "/images/campus-hall.jpg",
    alt: "A university interior prepared for ceremony",
    caption: "The institution",
    className: "md:col-span-4 aspect-[4/5]",
  },
  {
    src: "/images/graduates.jpg",
    alt: "Graduates waiting to hear their names",
    caption: "The graduates",
    className: "md:col-span-8 aspect-[16/10]",
  },
];

export function VisualStory() {
  return (
    <section className="bg-ivory py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="eyebrow">In the room</p>
          <h2 className="display-lg mt-5 text-balance text-navy">
            The work happens where the ceremony happens.
          </h2>
        </Reveal>
      </Container>
      <Container width="wide" className="mt-12">
        <div className="grid gap-4 md:grid-cols-12 md:grid-rows-[auto_auto]">
          {frames.map((frame, index) => (
            <Reveal
              key={frame.src}
              delay={index * 70}
              className={`relative overflow-hidden bg-navy ${frame.className}`}
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <p className="absolute bottom-4 left-5 text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-paper">
                {frame.caption}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
