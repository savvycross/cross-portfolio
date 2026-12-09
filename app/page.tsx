import { site } from "@/data/site";
import { brands } from "@/data/brands";
import { visibleProjects, type Project } from "@/data/projects";
import { formatDuration, getVimeoMeta, type VimeoMeta } from "@/lib/vimeo";
import { HeroReel } from "@/components/HeroReel";
import { Reveal } from "@/components/Reveal";
import { ProjectForm } from "@/components/ProjectForm";
import { Socials } from "@/components/Socials";
import { Story, type BrandTile } from "@/components/Story";
import { WorkRows, type WorkGroup } from "@/components/WorkRows";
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

/** Groups projects into one row per client, in the order they appear in data/projects.ts. */
function groupWork(projects: Project[], metas: VimeoMeta[], tiles: Record<string, BrandTile>): WorkGroup[] {
  const groups = new Map<string, WorkGroup & { cats: Set<string> }>();
  projects.forEach((p, i) => {
    const name = p.concept ? "Concepts" : (p.client ?? p.title);
    let g = groups.get(name);
    if (!g) {
      g = {
        key: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name,
        tile: tiles[name] ?? { src: p.poster ?? metas[i].thumbnail, kind: "thumb" },
        meta: { value: "", label: "" },
        tags: "",
        items: [],
        cats: new Set(),
      };
      groups.set(name, g);
    }
    p.categories.forEach((c) => g.cats.add(c));
    g.items.push({
      slug: p.slug,
      title: p.title,
      video: p.video,
      poster: p.poster ?? metas[i].thumbnail,
      aspect: metas[i].aspect,
      duration: formatDuration(metas[i].duration),
      nda: p.visibility === "nda",
    });
  });
  return [...groups.values()].map(({ cats, ...g }) => ({
    ...g,
    tags: [...cats].slice(0, 2).join(" · "),
    meta: brands[g.name]?.stat ?? {
      value: String(g.items.length),
      label: g.name === "Concepts" ? (g.items.length === 1 ? "concept" : "concepts") : g.items.length === 1 ? "video" : "videos",
    },
  }));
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
  const groups = groupWork(visibleProjects, metas, tiles);
  const clients = Object.keys(tiles);

  return (
    <>
      {/* Story */}
      <section className="container-x pt-14 sm:pt-24" aria-label="Introduction">
        <h1 className="sr-only">
          {site.name}, {site.shortTitle}
        </h1>
        <div className="max-w-[60rem]">
          <Story paragraphs={site.story} tiles={tiles} />
        </div>
        <div className="intro mt-10">
          <Socials />
        </div>
      </section>

      {/* Showreel */}
      <section id="reel" aria-label="Showreel" className="container-x mt-16 sm:mt-20">
        <HeroReel
          loopUrl={site.openingAnimation ?? site.showreel}
          reelUrl={site.showreel}
          poster={site.showreelPoster ?? reel.thumbnail}
          aspect={reel.aspect}
          duration={formatDuration(reel.duration)}
        />
      </section>

      {/* Worked with */}
      <section className="mt-20 sm:mt-24" aria-labelledby="clients-title">
        <div className="container-x">
          <p id="clients-title" className="eyebrow">
            Worked with
          </p>
        </div>
        <div className="container-x mt-6">
          <div className="marquee overflow-hidden">
            <ul className="marquee-track">
              {[0, 1].map((copy) =>
                clients.map((name) => (
                  <li key={`${copy}-${name}`} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center gap-3 pr-12 text-[19px] font-medium tracking-[-0.02em] text-soft">
                    <span className="relative size-8 overflow-hidden rounded-[9px] bg-surface">
                      {tiles[name].src && (
                        <Image
                          src={tiles[name].src!}
                          alt=""
                          fill
                          sizes="32px"
                          className={tiles[name].kind === "logo" ? "object-contain p-1.5" : "object-cover"}
                        />
                      )}
                    </span>
                    {name}
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="container-x scroll-mt-8 pt-24 sm:pt-32" aria-labelledby="work-title">
        <Heading eyebrow="Work" id="work-title">
          Selected work, by brand.
        </Heading>
        <WorkRows groups={groups} />
      </section>

      {/* Services */}
      <section id="services" className="container-x scroll-mt-8 pt-24 sm:pt-32" aria-labelledby="services-title">
        <Heading eyebrow="Services" id="services-title">
          What I make for you.
        </Heading>
        <ul className="grid gap-3 sm:grid-cols-2">
          {site.services.map((s, i) => (
            <Reveal as="li" key={s.outcome} variant="card" delay={(i % 2) * 90} className="card flex flex-col p-6 sm:p-7">
              <p className="text-[12px] tabular-nums text-mute">0{i + 1}</p>
              <h3 className="mt-2 text-[17px] font-medium tracking-[-0.01em] text-bone">{s.outcome}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-soft">{s.body}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {s.items.map((item) => (
                  <li key={item} className="rounded-full bg-surface px-2.5 py-1 text-[12px] text-soft">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="container-x scroll-mt-8 pb-16 pt-28 sm:pt-40" aria-labelledby="contact-title">
        <Reveal variant="text" className="flex flex-col items-center text-center">
          <h2 id="contact-title" className="font-display max-w-[18ch] text-[clamp(2.25rem,5vw,3.25rem)]">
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
          </div>
          <Socials className="mt-8 justify-center" />
        </Reveal>

        <Reveal variant="section" className="card mx-auto mt-16 max-w-2xl p-6 sm:p-10">
          <div id="start" className="scroll-mt-16">
            <p className="eyebrow">Send a brief</p>
            <p className="mt-2 text-[15px] text-soft">Tell me what you&rsquo;re launching and when.</p>
            <div className="mt-8">
              <ProjectForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
