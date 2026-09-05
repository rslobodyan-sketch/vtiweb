"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SETTLE_DELAYS = [0, 80, 200, 400, 700, 1100, 1600];

function scrollToHash() {
  const id = window.location.hash.replace(/^#/, "");
  if (!id) return false;
  const target = document.getElementById(id);
  if (!target) return false;

  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  target.scrollIntoView({ block: "start", inline: "nearest" });
  root.style.scrollBehavior = previous;
  return true;
}

export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const timers: number[] = [];
    let frame = 0;

    const run = () => {
      if (!window.location.hash) return;
      scrollToHash();
    };

    const tryUntilFound = () => {
      if (!window.location.hash || scrollToHash() || frame >= 12) return;
      frame += 1;
      requestAnimationFrame(tryUntilFound);
    };

    tryUntilFound();
    for (const delay of SETTLE_DELAYS) {
      timers.push(window.setTimeout(run, delay));
    }

    window.addEventListener("hashchange", run);
    window.addEventListener("load", run);

    return () => {
      for (const timer of timers) window.clearTimeout(timer);
      window.removeEventListener("hashchange", run);
      window.removeEventListener("load", run);
    };
  }, [pathname]);

  return null;
}
