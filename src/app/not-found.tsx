import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="bg-navy pt-40 pb-24 text-paper">
      <Container className="max-w-2xl">
        <p className="eyebrow text-orange-soft">404</p>
        <h1 className="display-lg mt-5">This page is not on the program.</h1>
        <p className="mt-6 text-lg text-white/70">
          The page you requested is not part of the Voice Talent International
          site. Return home or request a commencement consultation.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="/">Return home</Button>
          <Button href="/contact" variant="on-dark">
            Contact VTI
          </Button>
        </div>
      </Container>
    </section>
  );
}
