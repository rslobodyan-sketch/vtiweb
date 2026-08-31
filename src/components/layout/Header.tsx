"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { ctas, navigation, site } from "@/content/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(true);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuId = useId();
  const isHome = pathname === "/";
  const inverted = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function closeMenus() {
    setOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        inverted
          ? "bg-transparent text-paper"
          : "border-b border-navy/8 bg-ivory/95 text-navy backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <Logo
          tone={inverted ? "light" : "dark"}
          onNavigate={closeMenus}
          priority
        />

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {navigation.map((item) =>
            "children" in item ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  href={item.href}
                  className="nav-link text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
                  aria-current={pathname.startsWith("/services") ? "page" : undefined}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onFocus={() => setServicesOpen(true)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setServicesOpen(false);
                  }}
                >
                  {item.label}
                </Link>
                <div
                  className={cn(
                    "absolute left-0 top-full z-20 min-w-64 border border-navy/8 bg-paper py-3 shadow-[var(--shadow-lift)] transition-opacity",
                    servicesOpen ? "visible opacity-100" : "invisible opacity-0",
                  )}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={closeMenus}
                      className="block px-5 py-2.5 text-sm text-ink/80 hover:bg-ivory hover:text-navy"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-5 xl:flex">
          <a
            href={site.phone.href}
            className={cn(
              "text-[0.78rem] font-semibold tracking-[0.12em]",
              inverted ? "text-paper/80 hover:text-paper" : "text-navy/70 hover:text-navy",
            )}
          >
            {site.phone.display}
          </a>
          <Button href={ctas.primary.href} className="min-h-11 px-5">
            {ctas.primary.shortLabel}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center xl:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden className="relative block h-3.5 w-6">
            <span
              className={cn(
                "absolute left-0 h-px w-6 transition-all",
                inverted ? "bg-paper" : "bg-navy",
                open ? "top-1.5 rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute top-1.5 left-0 h-px w-6 transition-opacity",
                inverted ? "bg-paper" : "bg-navy",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-px w-6 transition-all",
                inverted ? "bg-paper" : "bg-navy",
                open ? "top-1.5 -rotate-45" : "top-3",
              )}
            />
          </span>
        </button>
      </div>

      {open ? (
      <div
        id={menuId}
        className="border-t border-white/10 bg-navy text-paper xl:hidden"
      >
        <nav aria-label="Mobile" className="flex max-h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto px-5 py-8">
          {navigation.map((item) => (
            <div key={item.href} className="border-b border-white/10 py-4">
              <Link href={item.href} onClick={closeMenus} className="font-display text-3xl">
                {item.label}
              </Link>
              {"children" in item ? (
                <div className="mt-3 flex flex-col gap-2 pl-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={closeMenus}
                      className="text-sm text-white/70"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <a href={site.phone.href} className="mt-6 text-orange-soft">
            {site.phone.display}
          </a>
          <Button href={ctas.primary.href} className="mt-6">
            {ctas.primary.shortLabel}
          </Button>
        </nav>
      </div>
      ) : null}
    </header>
  );
}
