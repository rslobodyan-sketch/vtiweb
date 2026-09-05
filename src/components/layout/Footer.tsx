import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { services } from "@/content/services";
import { site } from "@/content/site";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/universities", label: "Universities" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep text-paper">
      <Container width="wide" className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 font-display text-xl tracking-[-0.02em] text-orange-soft">
              {site.culture}
            </p>
            <p className="mt-4 max-w-md text-base leading-7 text-white/68">
              Professional name readers and commencement specialists helping
              universities deliver accurate, polished, and memorable graduation
              ceremonies.
            </p>
            <p className="mt-6 text-sm leading-7 text-white/55">
              {site.legalName}
              <br />
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
            </p>
            <a
              href={site.phone.href}
              className="mt-5 inline-block text-orange-soft hover:text-paper"
            >
              {site.phone.display}
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-orange-soft">
                Services
              </p>
              <ul className="mt-4 space-y-2.5">
                {services.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="text-sm text-white/70 hover:text-paper"
                    >
                      {service.navTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-orange-soft">
                Company
              </p>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-orange-soft">
                Legal
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link href="/privacy" className="text-sm text-white/70 hover:text-paper">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/accessibility"
                    className="text-sm text-white/70 hover:text-paper"
                  >
                    Accessibility
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-sm text-white/70 hover:text-paper"
                  >
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs tracking-[0.08em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.legalName}. All rights reserved.</p>
          <p>Professional name readers for university commencement.</p>
        </div>
      </Container>
    </footer>
  );
}
