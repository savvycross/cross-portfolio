import { site } from "@/data/site";
import { brands, topBrands } from "@/data/brands";
import { visibleProjects, type Project } from "@/data/projects";
import { formatDuration, getVimeoMeta, type VimeoMeta } from "@/lib/vimeo";
import { HeroReel } from "@/components/HeroReel";
import { Reveal } from "@/components/Reveal";
import { ProjectForm } from "@/components/ProjectForm";
import { Socials } from "@/components/Socials";
import { Story, type BrandTile } from "@/components/Story";
import { WorkRows, type WorkGroup, type WorkItem } from "@/components/WorkRows";
import Image from "next/image";

function Heading({ eyebrow, id, children }: { eyebrow: string; id: string; children: React.ReactNode }) {
  return (
    <Reveal variant="text" className="mb-8 sm:mb-10">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="font-display mt-3 text-[clamp(2.25rem,4.6vw,3rem)]">
        {children}
      </h2>
    </Reveal>
  );
}

const ic = { viewBox: "0 0 20 20", className: "size-[18px]", fill: "none", stroke: "currentColor", strokeWidth: 1.5, "aria-hidden": true } as const;
/** One small line icon per service card, in order. */
const serviceIcons = [
  // Explain: play in a frame
  <svg key="a" {...ic}><rect x="2.5" y="4" width="15" height="12" rx="2" /><path d="M8.5 7.5v5l4-2.5z" fill="currentColor" stroke="none" /></svg>,
  // Launch: rocket-ish arrow
  <svg key="b" {...ic}><path d="M5 15l10-10M8 5h7v7" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  // Brand motion: orbit
  <svg key="c" {...ic}><circle cx="10" cy="10" r="2.5" /><ellipse cx="10" cy="10" rx="7.5" ry="3.5" /></svg>,
  // Keep showing up: repeat
  <svg key="d" {...ic}><path d="M4 8a6 6 0 0 1 10.5-3M16 12a6 6 0 0 1-10.5 3M14.5 2v3h-3M5.5 18v-3h3" strokeLinecap="round" strokeLinejoin="round" /></svg>,
];

/**
 * The work list: one row per top brand (data/brands.ts → topBrands, in that order),
 * then a single "All videos" row holding every other project.
 */
function groupWork(projects: Project[], metas: VimeoMeta[], tiles: Record<string, BrandTile>): WorkGroup[] {
  const item = (p: Project, i: number): WorkItem => ({
    slug: p.slug,
    title: p.title,
    video: p.video,
    xUrl: p.xUrl,
    poster: p.poster ?? metas[i].thumbnail,
    aspect: metas[i].aspect,
    duration: formatDuration(metas[i].duration),
    nda: p.visibility === "nda",
  });
  const count = (n: number) => ({ value: String(n), label: n === 1 ? "video" : "videos" });
  const tagsOf = (ps: Project[]) => [...new Set(ps.flatMap((p) => p.categories))].slice(0, 2).join(" · ");

  const rows: WorkGroup[] = topBrands.flatMap((name) => {
    const own = projects.map((p, i) => [p, i] as const).filter(([p]) => p.client === name);
    if (!own.length) {
      return tiles[name]
        ? [{ key: name.toLowerCase(), name, tile: tiles[name], meta: { value: "", label: "Coming soon" }, tags: "", items: [] }]
        : [];
    }
    return [
      {
        key: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name,
        tile: tiles[name],
        meta: brands[name]?.stat ?? count(own.length),
        tags: tagsOf(own.map(([p]) => p)),
        items: own.map(([p, i]) => item(p, i)),
      },
    ];
  });

  const rest = projects.map((p, i) => [p, i] as const).filter(([p]) => !p.client || !topBrands.includes(p.client));
  if (rest.length) {
    rows.push({
      key: "all-videos",
      name: "All videos",
      tile: { src: null, kind: "icon" },
      meta: count(rest.length),
      tags: [...new Set(rest.map(([p]) => (p.concept ? `${p.title} (concept)` : (p.client ?? p.title))))].slice(0, 3).join(", ") + (rest.length > 3 ? "…" : ""),
      items: rest.map(([p, i]) => item(p, i)),
    });
  }
  return rows;
}

export default async function Home() {
  const [reel, ...metas] = await Promise.all([
    getVimeoMeta(site.showreel),
    ...visibleProjects.map((p) => getVimeoMeta(p.video)),
  ]);

  // Each brand's tile: its logo if there is one, otherwise its first video's thumbnail.
  const tiles: Record<string, BrandTile> = {};
  visibleProjects.forEach((p, i) => {
    const name = p.client;
    if (!name || tiles[name]) return;
    const logo = brands[name]?.logo;
    tiles[name] = logo ? { src: logo, kind: "logo" } : { src: p.poster ?? metas[i].thumbnail, kind: "thumb" };
  });
  Object.entries(brands).forEach(([name, b]) => {
    if (!tiles[name] && b.logo) tiles[name] = { src: b.logo, kind: "logo" };
  });
  const groups = groupWork(visibleProjects, metas, tiles);
  const clients = topBrands.filter((name) => tiles[name]);

  return (
    <div>
      {/* Story */}
      <section className="band band-first" aria-label="Introduction">
        <div className="container-x pb-14 pt-14 sm:pb-20 sm:pt-24">
          <h1 className="sr-only">
            {site.name}, {site.shortTitle}
          </h1>
          <div className="max-w-[60rem]">
            <Story paragraphs={site.story} tiles={tiles} />
          </div>
          <div className="intro mt-10">
            <Socials />
          </div>
        </div>
      </section>

      {/* Showreel */}
      <section id="reel" aria-label="Showreel" className="band">
        <div className="container-x py-10 sm:py-14">
          <HeroReel
            loopUrl={site.openingAnimation ?? site.showreel}
            reelUrl={site.showreel}
            poster={site.showreelPoster ?? reel.thumbnail}
            aspect={reel.aspect}
            duration={formatDuration(reel.duration)}
          />
        </div>
      </section>

      {/* Worked with: one cell per top brand */}
      <section className="band" aria-labelledby="clients-title">
        <div className="container-x py-10 sm:py-12">
          <p id="clients-title" className="eyebrow text-center">
            Worked with
          </p>
          <ul
            className="cells mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
            style={{ "--n": clients.length } as React.CSSProperties}
          >
            {clients.map((name, i) => (
              <Reveal as="li" key={name} variant="ui" delay={i * 60} className="cell flex items-center justify-center gap-2.5 px-4 py-6">
                <span className="relative size-7 shrink-0 overflow-hidden rounded-[8px] bg-surface">
                  {tiles[name].src && <Image src={tiles[name].src!} alt="" fill sizes="28px" className="object-cover" />}
                </span>
                <span className="truncate text-[16px] font-medium tracking-[-0.02em] text-soft">{name}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="band scroll-mt-4" aria-labelledby="work-title">
        <div className="container-x py-20 sm:py-28">
          <Heading eyebrow="Work" id="work-title">
            Selected work, by brand.
          </Heading>
          <WorkRows groups={groups} />
        </div>
      </section>

      {/* Services: a grid of cells */}
      <section id="services" className="band band-tint scroll-mt-4" aria-labelledby="services-title">
        <div className="container-x py-20 sm:py-28">
          <Heading eyebrow="Services" id="services-title">
            What I make for you.
          </Heading>
          <ul className="cells grid sm:grid-cols-2">
            {site.services.map((s, i) => (
              <Reveal as="li" key={s.outcome} variant="ui" delay={(i % 2) * 90} className="cell flex flex-col bg-card p-6 sm:p-8">
                <span className="grid size-9 place-items-center rounded-[10px] bg-surface text-bone">{serviceIcons[i % serviceIcons.length]}</span>
                <h3 className="mt-5 text-[19px] font-medium tracking-[-0.02em] text-bone">{s.outcome}</h3>
                <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-soft">{s.body}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {s.items.map((item) => (
                    <li key={item} className="rounded-full border border-line px-2.5 py-1 text-[12px] text-soft">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="band scroll-mt-4" aria-labelledby="contact-title">
        <div className="container-x py-24 sm:py-32">
          <Reveal variant="text" className="flex flex-col items-center text-center">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="font-display mt-3 max-w-[18ch] text-[clamp(2.25rem,5vw,3.25rem)]">
              Let&rsquo;s make your product easy to get.
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-soft">{site.availability}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="rounded-full bg-bone px-6 py-3 text-[15px] font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                Email me
              </a>
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card rounded-full px-6 py-3 text-[15px] font-medium text-bone transition-transform hover:-translate-y-0.5"
              >
                Book a call
              </a>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="card rounded-full px-6 py-3 text-[15px] font-medium text-bone transition-transform hover:-translate-y-0.5"
              >
                Resume
              </a>
            </div>
            <Socials className="mt-8 justify-center" />
          </Reveal>

          <Reveal variant="section" className="mx-auto mt-16 max-w-2xl border border-line bg-card p-6 sm:p-10">
            <div id="start" className="scroll-mt-16">
              <p className="eyebrow">Send a brief</p>
              <p className="mt-2 text-[15px] text-soft">Tell me what you&rsquo;re launching and when.</p>
              <div className="mt-8">
                <ProjectForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
