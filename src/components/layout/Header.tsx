"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { ctas, navigation, site } from "@/content/site";
import { cn } from "@/lib/cn";

function hashOf(href: string) {
  const index = href.indexOf("#");
  return index >= 0 ? href.slice(index) : "";
}

const homeSectionIds = [
  "services",
  "how-it-works",
  "work-behind-every-name",
  "behind-the-ceremony",
  "about",
  "work",
  "universities",
  "faq",
  "contact",
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hash, setHash] = useState("");
  const menuId = useId();
  const submenuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const servicesTriggerRef = useRef<HTMLAnchorElement>(null);
  const isHome = pathname === "/";
  const inverted = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) return;

    let frame = 0;
    const update = () => {
      const marker = window.innerHeight * 0.32;
      let current = "";
      for (const id of homeSectionIds) {
        const node = document.getElementById(id);
        if (!node) continue;
        if (node.getBoundingClientRect().top <= marker) current = id;
      }
      setHash(current ? `#${current}` : "");
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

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

  useEffect(() => {
    if (!open) return;

    const drawer = document.getElementById(menuId);
    const first = drawer?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, menuId]);

  function navHref(href: string) {
    const section = hashOf(href);
    return isHome && section ? section : href;
  }

  function isCurrent(href: string, pageHref?: string) {
    const section = hashOf(href);
    if (pageHref && pathname.startsWith(pageHref) && pageHref !== "/") return true;
    return isHome && section !== "" && hash === section;
  }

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
                  ref={servicesTriggerRef}
                  href={navHref(item.href)}
                  className="nav-link text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
                  aria-current={isCurrent(item.href, item.pageHref) ? "page" : undefined}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  aria-controls={submenuId}
                  onFocus={() => setServicesOpen(true)}
                  onClick={() => setHash(hashOf(item.href))}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setServicesOpen(false);
                      servicesTriggerRef.current?.focus();
                    }
                  }}
                >
                  {item.label}
                </Link>
                <div
                  id={submenuId}
                  hidden={!servicesOpen}
                  className={cn(
                    "absolute left-0 top-full z-20 min-w-64 border border-navy/8 bg-paper py-3 shadow-[var(--shadow-lift)]",
                    servicesOpen ? "visible" : "invisible",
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
                href={navHref(item.href)}
                className="nav-link text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
                aria-current={isCurrent(item.href, item.pageHref) ? "page" : undefined}
                onClick={() => setHash(hashOf(item.href))}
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
          <Button
            href={navHref(ctas.primary.href)}
            className="min-h-11 px-5"
            onClick={() => setHash("#contact")}
          >
            {ctas.primary.shortLabel}
          </Button>
        </div>

        <button
          ref={menuButtonRef}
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
                "absolute top-1.5 left-0 h-px w-6 transition-all",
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
                <Link
                  href={navHref(item.href)}
                  onClick={() => {
                    setHash(hashOf(item.href));
                    closeMenus();
                  }}
                  className="font-display text-3xl"
                >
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
            <Button
              href={navHref(ctas.primary.href)}
              className="mt-6"
              onClick={() => {
                setHash("#contact");
                closeMenus();
              }}
            >
              {ctas.primary.shortLabel}
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
