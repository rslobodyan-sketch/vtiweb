"use client";

import { useState } from "react";

type VideoCardProps = {
  id: string;
  title: string;
  description: string;
  context?: string;
};

export function VideoCard({ id, title, description, context }: VideoCardProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="group">
      <div className="relative aspect-video overflow-hidden bg-navy shadow-[var(--shadow-lift)]">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&autoplay=1`}
            title={title}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; autoplay"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0"
            aria-label={`Play ${title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-navy/35" aria-hidden />
            <span
              className="absolute inset-0 flex items-center justify-center"
              aria-hidden
            >
              <span className="flex h-14 w-14 items-center justify-center border border-paper/70 bg-navy/50">
                <span className="ml-0.5 border-y-[7px] border-l-[12px] border-y-transparent border-l-paper" />
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-5">
        {context ? (
          <p className="text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-orange">
            {context}
          </p>
        ) : null}
        <h3 className="mt-2 font-display text-2xl tracking-[-0.02em] text-navy">
          {title}
        </h3>
        <p className="mt-2 text-base leading-7 text-ink/75">{description}</p>
      </figcaption>
    </figure>
  );
}
