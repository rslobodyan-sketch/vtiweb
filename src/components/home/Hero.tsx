import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ctas } from "@/content/site";

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-navy text-paper">
      <Image
        src="/images/hero.jpg"
        alt="A professional microphone before a seated commencement audience"
        fill
        priority
        className="ken-burns object-cover object-[center_30%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy/88 to-navy/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy/20" />

      <Container width="wide" className="relative flex min-h-[100svh] items-end pb-16 pt-36 sm:pb-24">
        <div className="max-w-4xl">
          <p className="eyebrow text-orange-soft">Voice Talent International</p>
          <h1 className="display-xl mt-6 text-balance">Every Name Matters.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
            Professional name readers for university commencement. Accuracy,
            presence, and the operational coordination the ceremony requires.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href={ctas.primary.href}>{ctas.primary.label}</Button>
            <Button href={ctas.services.href} variant="on-dark">
              {ctas.services.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
