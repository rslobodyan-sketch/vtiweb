"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CallSheetPreview } from "@/components/home/CallSheetPreview";
import { Container } from "@/components/ui/Container";
import { workBehind, workStages } from "@/content/work-behind";
import { cn } from "@/lib/cn";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function StageFacts({
  facts,
  tone = "light",
}: {
  facts: readonly { label: string; value: string }[];
  tone?: "light" | "dark";
}) {
  if (facts.length === 0) return null;

  return (
    <dl className="mt-8 grid gap-4 sm:grid-cols-2">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className={cn(
            "border-t pt-3",
            tone === "dark" ? "border-white/15" : "border-navy/10",
          )}
        >
          <dt
            className={cn(
              "text-[0.62rem] font-semibold tracking-[0.16em] uppercase",
              tone === "dark" ? "text-orange-soft" : "text-orange",
            )}
          >
            {fact.label}
          </dt>
          <dd
            className={cn(
              "mt-1 font-display text-xl tracking-[-0.02em]",
              tone === "dark" ? "text-paper" : "text-navy",
            )}
          >
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function StageVisual({ stageId }: { stageId: (typeof workStages)[number]["id"] }) {
  if (stageId === "brief") {
    return (
      <div className="relative isolate min-h-[22rem] overflow-hidden bg-navy text-paper lg:h-full">
        <Image
          src="/images/campus-hall.jpg"
          alt=""
          fill
          className="object-cover opacity-25"
          sizes="(min-width: 1024px) 48vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/70 to-navy/40" />
        <div className="relative p-6 sm:p-8">
          <p className="text-[0.62rem] font-semibold tracking-[0.2em] uppercase text-orange-soft">
            Brief received
          </p>
          <StageFacts facts={workStages[0].facts} tone="dark" />
        </div>
      </div>
    );
  }

  if (stageId === "team") {
    return (
      <div className="flex min-h-[22rem] flex-col justify-between border border-navy/10 bg-paper p-6 sm:p-8 lg:h-full">
        <div>
          <p className="text-[0.62rem] font-semibold tracking-[0.2em] uppercase text-orange">
            Reader assignment
          </p>
          <p className="mt-5 font-display text-4xl tracking-[-0.03em] text-navy sm:text-5xl">
            Lead professional reader
          </p>
          <p className="mt-3 text-base text-ink/70">
            Placed for a university-wide commencement. Role, lectern, and cue
            confirmed with the ceremony team.
          </p>
        </div>
        <StageFacts facts={workStages[1].facts} />
      </div>
    );
  }

  if (stageId === "call-sheet") {
    return <CallSheetPreview />;
  }

  if (stageId === "ceremony") {
    return (
      <div className="relative min-h-[22rem] overflow-hidden bg-navy lg:h-full">
        <Image
          src="/images/ceremony-audience.jpg"
          alt="A commencement audience in a university hall"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 48vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/25 to-transparent" />
        <p className="absolute bottom-6 left-6 text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-paper">
          Ceremony day
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-[22rem] flex-col justify-between bg-navy-deep p-6 text-paper sm:p-8 lg:h-full">
      <p className="text-[0.62rem] font-semibold tracking-[0.2em] uppercase text-orange-soft">
        Assignment close
      </p>
      <ol>
        {workStages[4].facts.map((fact, index) => (
          <li
            key={fact.label}
            className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 border-t border-white/12 py-5"
          >
            <span className="font-display text-3xl text-orange-soft">0{index + 1}</span>
            <span>
              <span className="block font-display text-2xl tracking-[-0.02em]">
                {fact.label}
              </span>
              <span className="mt-1 block text-sm text-white/60">{fact.value}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function StageCopy({ stage }: { stage: (typeof workStages)[number] }) {
  return (
    <>
      <p className="font-display text-5xl text-orange sm:text-6xl">{stage.number}</p>
      <p className="mt-5 text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-orange">
        {stage.kicker}
      </p>
      <h3 className="display-md mt-3 text-balance text-navy">{stage.title}</h3>
      <p className="mt-4 max-w-md text-base leading-7 text-ink/75 sm:text-lg">
        {stage.body}
      </p>
    </>
  );
}

function Intro() {
  return (
    <header className="max-w-3xl">
      <p className="eyebrow">{workBehind.eyebrow}</p>
      <h2 className="display-lg mt-5 text-balance text-navy">{workBehind.title}</h2>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/72">{workBehind.lede}</p>
    </header>
  );
}

function Sequence() {
  return (
    <div className="work-sequence bg-ivory py-20 sm:py-28 lg:hidden">
      <Container width="wide">
        <Intro />
        <ol className="mt-14 space-y-16">
          {workStages.map((stage) => (
            <li key={stage.id}>
              <StageCopy stage={stage} />
              <div className="mt-8 overflow-hidden">
                <StageVisual stageId={stage.id} />
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </div>
  );
}

export function WorkBehindTheName() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [fill, setFill] = useState(0);

  useEffect(() => {
    const node = pinRef.current;
    if (!node) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    const update = () => {
      if (!desktop.matches || motion.matches) {
        setActive(0);
        setFill(0);
        return;
      }

      const rect = node.getBoundingClientRect();
      const scrollable = node.offsetHeight - window.innerHeight;
      const progress = scrollable > 0 ? clamp(-rect.top / scrollable, 0, 1) : 0;
      const index = Math.min(
        workStages.length - 1,
        Math.floor(progress * workStages.length + 0.001),
      );
      setActive(index);
      setFill(progress);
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
    desktop.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      desktop.removeEventListener("change", update);
      motion.removeEventListener("change", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="work-behind-every-name" className="bg-ivory text-ink">
      <Sequence />

      <div className="hidden bg-ivory pt-24 pb-4 lg:block">
        <Container width="wide">
          <Intro />
        </Container>
      </div>

      <div ref={pinRef} className="work-pin hidden lg:block">
        <div className="work-sticky flex flex-col pt-16 pb-8">
          <Container width="wide" className="flex min-h-0 flex-1 flex-col">
            <ol className="sr-only">
              {workStages.map((stage) => (
                <li key={stage.id}>
                  <h3>
                    {stage.number} {stage.kicker}: {stage.title}
                  </h3>
                  <p>{stage.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 grid min-h-0 flex-1 grid-cols-12 items-stretch gap-10 xl:gap-16" aria-hidden>
              <div className="col-span-5 flex flex-col">
                <div className="grid">
                  {workStages.map((stage, index) => (
                    <div
                      key={stage.id}
                      className={cn(
                        "col-start-1 row-start-1 transition-opacity duration-500 ease-out",
                        index === active
                          ? "z-10 opacity-100"
                          : "pointer-events-none z-0 opacity-0",
                      )}
                    >
                      <StageCopy stage={stage} />
                    </div>
                  ))}
                </div>
                <p className="mt-auto flex gap-5 pt-8 font-display text-sm tracking-[0.12em]">
                  {workStages.map((stage, index) => (
                    <span
                      key={stage.id}
                      className={cn(
                        "transition-colors duration-300",
                        index === active ? "text-orange" : "text-navy/28",
                      )}
                    >
                      {stage.number}
                    </span>
                  ))}
                </p>
              </div>

              <div className="col-span-7 grid">
                {workStages.map((stage, index) => (
                  <div
                    key={stage.id}
                      className={cn(
                        "col-start-1 row-start-1 overflow-hidden transition-[opacity,transform] duration-700 ease-out",
                        index === active
                          ? "z-10 scale-100 opacity-100"
                          : "pointer-events-none z-0 scale-[0.985] opacity-0",
                      )}
                  >
                    <StageVisual stageId={stage.id} />
                  </div>
                ))}
              </div>
            </div>
          </Container>

          <div className="mt-8 h-px bg-navy/10" aria-hidden>
            <div
              className="h-full bg-orange"
              style={{ width: `${fill * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
