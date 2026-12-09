"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { VideoPlayer } from "./VideoPlayer";
import type { BrandTile } from "./Story";

export type WorkItem = {
  slug: string;
  title: string;
  video: string;
  xUrl?: string;
  poster: string | null;
  aspect: number;
  duration: string | null;
  nda: boolean;
};

export type WorkGroup = {
  key: string;
  name: string;
  tile: BrandTile;
  meta: { value: string; label: string };
  tags: string;
  items: WorkItem[];
};

/** One row per brand. Opening a row reveals its videos, which play in place. */
export function WorkRows({ groups }: { groups: WorkGroup[] }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set(groups[0] ? [groups[0].key] : []));
  const toggle = (k: string) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });

  return (
    <ul className="space-y-3">
      {groups.map((g) => {
        const isOpen = open.has(g.key);
        if (!g.items.length) {
          return (
            <li key={g.key} className="card flex items-center gap-4 p-3 pr-5 sm:p-4 sm:pr-6">
              <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-[11px] bg-surface">
                {g.tile.src && <Image src={g.tile.src} alt="" fill sizes="44px" className="object-cover" />}
              </span>
              <span className="min-w-0 flex-1 truncate text-[16px] font-medium tracking-[-0.01em] text-bone">{g.name}</span>
              <span className="shrink-0 rounded-full bg-surface px-3 py-1 text-[13px] text-soft">{g.meta.label}</span>
            </li>
          );
        }
        return (
          <li key={g.key} className="row card" data-open={isOpen || undefined}>
            <button
              type="button"
              onClick={() => toggle(g.key)}
              aria-expanded={isOpen}
              aria-controls={`row-${g.key}`}
              className="flex w-full cursor-pointer items-center gap-4 p-3 pr-5 text-left sm:p-4 sm:pr-6"
            >
              <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-[11px] bg-surface">
                {g.tile.src ? (
                  <Image src={g.tile.src} alt="" fill sizes="44px" className="object-cover" />
                ) : (
                  // "All videos": a stack-of-clips icon.
                  <svg viewBox="0 0 20 20" className="size-5 text-bone" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <rect x="2.5" y="5.5" width="12" height="11" rx="2" />
                    <path d="M5.5 3.5h10a2 2 0 0 1 2 2v8" strokeLinecap="round" />
                    <path d="M7.5 8.6v4.8l4-2.4z" fill="currentColor" stroke="none" />
                  </svg>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[16px] font-medium tracking-[-0.01em] text-bone">{g.name}</span>
                <span className="mt-0.5 block truncate text-[13px] text-mute sm:hidden">{g.tags}</span>
              </span>
              <span className="hidden truncate text-[13px] text-mute md:block">{g.tags}</span>
              <span className="shrink-0 whitespace-nowrap text-[14px] sm:ml-6">
                <b className="font-semibold text-bone">{g.meta.value}</b> <span className="text-mute">{g.meta.label}</span>
              </span>
              <svg viewBox="0 0 16 16" className="caret size-4 shrink-0 text-soft" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div id={`row-${g.key}`} className="row-body" inert={!isOpen}>
              <div>
                <div className="grid gap-x-3 gap-y-5 px-3 pb-4 sm:grid-cols-2 sm:px-4 sm:pb-5 lg:grid-cols-3">
                  {g.items.map((it) => (
                    <figure key={it.slug}>
                      {it.nda ? (
                        <div className="grid aspect-video place-items-center rounded-[12px] bg-surface text-sm text-mute">Under NDA</div>
                      ) : (
                        <VideoPlayer url={it.video} title={it.title} poster={it.poster} aspect={16 / 9} duration={it.duration} compact />
                      )}
                      <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 px-0.5 text-[14px]">
                        <span className="truncate text-bone">{it.title}</span>
                        {it.xUrl ? (
                          <a
                            href={it.xUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex shrink-0 items-center gap-1.5 text-[13px] text-mute transition-colors hover:text-bone"
                          >
                            <svg viewBox="0 0 24 24" className="size-3" fill="currentColor" aria-hidden="true">
                              <path d="M18.9 1.2h3.7l-8 9.2 9.4 12.4h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9zm-1.3 19.4h2L6.5 3.3H4.3l13.3 17.3z" />
                            </svg>
                            View on X
                          </a>
                        ) : (
                          <Link href={`/work/${it.slug}`} className="shrink-0 text-[13px] text-mute transition-colors hover:text-bone">
                            Details ↗
                          </Link>
                        )}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
