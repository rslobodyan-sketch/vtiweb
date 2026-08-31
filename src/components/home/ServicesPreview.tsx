import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { services } from "@/content/services";
import { ctas } from "@/content/site";

export function ServicesPreview() {
  return (
    <Section tone="navy" width="wide">
      <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow text-orange-soft">Services</p>
          <h2 className="display-lg mt-5 text-balance">
            Built around the ceremony, not a generic voice booking.
          </h2>
        </div>
        <Button href={ctas.services.href} variant="on-dark">
          View all services
        </Button>
      </Reveal>

      <div className="mt-16 grid gap-6 lg:grid-cols-12">
        {services.map((service, index) => {
          const featured = index === 0;
          return (
            <Reveal
              key={service.slug}
              delay={index * 70}
              className={featured ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <Link
                href={service.href}
                className="group relative block min-h-[22rem] overflow-hidden bg-navy-deep"
              >
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  className="object-cover opacity-40 transition duration-700 group-hover:scale-105 group-hover:opacity-50"
                  sizes={featured ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                  <p className="text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-orange-soft">
                    {service.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-3xl tracking-[-0.03em] sm:text-4xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-white/72 sm:text-base">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-block text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-paper">
                    Learn more
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
