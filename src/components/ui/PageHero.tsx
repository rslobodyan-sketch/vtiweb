import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lede: string;
  image?: {
    src: string;
    alt: string;
  };
};

export function PageHero({ eyebrow, title, lede, image }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-32 pb-20 text-paper sm:pt-40 sm:pb-28">
      {image ? (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            className="ken-burns object-cover opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/88 to-navy/70" />
        </>
      ) : null}
      <Container className="relative">
        <Reveal>
          <p className="eyebrow text-orange-soft">{eyebrow}</p>
          <h1 className="display-lg mt-6 max-w-4xl text-balance">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
            {lede}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
