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
                {g.tile.src && (
                  <Image
                    src={g.tile.src}
                    alt=""
                    fill
                    sizes="44px"
                    className={g.tile.kind === "logo" ? "object-contain p-2" : "object-cover"}
                  />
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
                        <Link href={`/work/${it.slug}`} className="shrink-0 text-[13px] text-mute transition-colors hover:text-bone">
                          Details ↗
                        </Link>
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
