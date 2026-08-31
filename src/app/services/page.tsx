import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Commencement Services",
  description:
    "Professional name reading, recorded names, script-writing, live announcements, and commencement planning for universities and colleges.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Commencement support built for the live moment."
        lede="Voice Talent International offers live professional name reading for university and college commencements, with recorded announcements, script-writing, and ceremony logistics around the same specialist work."
        image={{
          src: "/images/ceremony-audience.jpg",
          alt: "A commencement audience in a university hall",
        }}
      />

      <Section tone="ivory">
        <Reveal className="max-w-3xl">
          <p className="text-lg leading-8 text-ink/78">
            VTI specializes in reading long and challenging names, with
            extensive experience handling names from over 100 countries. For
            more than 25 years, these services have been provided to public and
            private universities, for-profit institutions, and secondary
            organizations across the United States. A team of more than two
            dozen readers can be matched to the needs of each institution.
          </p>
        </Reveal>
      </Section>

      <Section tone="paper" width="wide">
        <div className="space-y-16">
          {services.map((service, index) => (
            <Reveal key={service.slug}>
              <article className="grid items-center gap-8 lg:grid-cols-12">
                <div
                  className={`relative overflow-hidden bg-navy ${
                    index % 2 === 0 ? "lg:col-span-6" : "lg:col-span-6 lg:order-2"
                  } aspect-[16/10]`}
                >
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
                <div className="lg:col-span-5 lg:px-6">
                  <p className="eyebrow">{service.eyebrow}</p>
                  <h2 className="display-md mt-4 text-navy">{service.title}</h2>
                  <p className="mt-4 text-lg leading-8 text-ink/75">
                    {service.summary}
                  </p>
                  <Link
                    href={service.href}
                    className="mt-6 inline-block text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-navy hover:text-orange"
                  >
                    Learn more
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
