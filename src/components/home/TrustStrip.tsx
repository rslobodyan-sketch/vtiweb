import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { featuredUniversities } from "@/content/site";

export function TrustStrip() {
  return (
    <section className="border-y border-navy/8 bg-paper py-10">
      <Container width="wide">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-orange">
              Trusted by commencement teams
            </p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-stone">
              A partial list of universities and colleges that have engaged VTI
              for professional name reading.
            </p>
          </div>
          <Link
            href="/universities"
            className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-navy hover:text-orange"
          >
            View the full client list
          </Link>
        </div>
        <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-5">
          {featuredUniversities.map((name) => (
            <li
              key={name}
              className="border-t border-navy/10 pt-3 font-display text-[1.05rem] leading-snug tracking-[-0.02em] text-navy"
            >
              {name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
