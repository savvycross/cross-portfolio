import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { visibleProjects } from "@/data/projects";
import { formatDuration, getVimeoMeta } from "@/lib/vimeo";
import { HeroReel } from "@/components/HeroReel";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal, SplitWords } from "@/components/Reveal";
import { ProjectForm } from "@/components/ProjectForm";
import { ArrowIcon } from "@/components/icons";
import { EnquiryLink } from "@/components/Enquiry";
import { AvailabilityTicker } from "@/components/AvailabilityTicker";
import { Robot } from "@/components/Robot";
import { Chip, Emoji } from "@/components/Chip";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-mute">
      {children}
    </p>
  );
}

const h2 = "font-display text-[clamp(1.75rem,3.2vw,3rem)]";

export default async function Home() {
  const [reel, ...metas] = await Promise.all([
    getVimeoMeta(site.showreel),
    ...visibleProjects.map((p) => getVimeoMeta(p.video)),
  ]);
  const [featured, ...rest] = visibleProjects;
  // Thumbnail of a project by slug, for the small pictures set into headlines.
  const thumb = (slug: string) => {
    const i = visibleProjects.findIndex((p) => p.slug === slug);
    return i < 0 ? null : (visibleProjects[i].poster ?? metas[i].thumbnail);
  };

  return (
    <>
      {/* Hero */}
      <section className="container-x pt-20 sm:pt-32" aria-labelledby="hero-title">
        <div className="intro">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-mute">
            <span className="text-bone">{site.name}</span>
            <span className="h-px w-6 bg-line" aria-hidden="true" />
            <span>{site.shortTitle}</span>
            <span className="flex items-center gap-2">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inset-0 animate-ping rounded-full bg-live/60 motion-reduce:hidden" />
                <span className="relative size-2 rounded-full bg-live" />
              </span>
              Available for work
            </span>
          </p>
          <h1
            id="hero-title"
            className="font-display mt-10 max-w-[23ch] text-[clamp(2.25rem,4.9vw,4.75rem)] leading-[1.06] text-bone"
          >
            I&rsquo;m <Chip src={site.portrait.src} round /> Cross, a motion designer helping{" "}
            <Chip src={thumb("nilgpt")} />
            AI, <Chip src={thumb("sendana")} />
            fintech and <Chip src={thumb("hedge")} />
            Web3 brands explain <Emoji>⚡</Emoji> what they&rsquo;re building.
          </h1>
          <div className="mt-12 flex flex-col gap-10 sm:mt-16 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-base leading-relaxed text-mute sm:text-lg">{site.positioning}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#work"
                className="rounded-none bg-bone px-6 py-3 text-sm font-medium text-ink transition-colors hover:opacity-80"
              >
                View work
              </Link>
              <Link
                href="#start"
                className="rounded-none border border-line px-6 py-3 text-sm text-bone transition-colors hover:border-bone/40"
              >
                Start a project
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Showreel */}
      <section id="reel" aria-label="Showreel" className="container-x mt-20 sm:mt-28">
        <HeroReel
          loopUrl={site.openingAnimation ?? site.showreel}
          reelUrl={site.showreel}
          poster={site.showreelPoster ?? reel.thumbnail}
          aspect={reel.aspect}
          duration={formatDuration(reel.duration)}
        />
      </section>

      {/* About */}
      <section id="about" className="container-x section" aria-labelledby="about-title">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <div>
            <Reveal variant="ui">
              <SectionLabel>About</SectionLabel>
            </Reveal>
            <Reveal variant="media" className="mt-10 max-w-lg">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-surface">
                <Image
                  src={site.portrait.src}
                  alt={site.portrait.alt}
                  fill
                  sizes="(min-width: 1024px) 32rem, 100vw"
                  quality={95}
                  placeholder="blur"
                  className="object-cover object-[50%_20%]"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:pt-20">
            <Reveal as="h2" variant="words" id="about-title" className={`${h2} max-w-[24ch]`}>
              <SplitWords
                segments={[
                  "I work with startups and tech companies on ",
                  { node: <Chip src={thumb("sp3nd")} /> },
                  "product motion, ",
                  { node: <Chip src={thumb("aster-open-a-position")} /> },
                  "launch videos, ",
                  { node: <Chip src={thumb("klava")} /> },
                  "explainers and ",
                  { node: <Emoji>✨</Emoji> },
                  "UI animation.",
                ]}
              />
            </Reveal>
            <div className="mt-12 max-w-xl space-y-6 text-lg leading-relaxed text-mute">
              {[site.about[0], site.about[2]].map((p, i) => (
                <Reveal as="p" key={p} delay={150 + i * 120}>
                  {p}
                </Reveal>
              ))}
            </div>

            <Reveal variant="section" className="mt-16 border-t border-line pt-12">
              <AvailabilityTicker label={site.availabilityLabel} items={site.opportunities} />
            </Reveal>

            <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              <Reveal variant="ui">
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Tools</dt>
                <dd className="mt-2 text-bone">{site.tools.primary.join(", ")}</dd>
              </Reveal>
              <Reveal variant="ui" delay={100}>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Workflow</dt>
                <dd className="mt-2 text-bone">{site.tools.workflow.join(", ")}</dd>
              </Reveal>
            </dl>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="container-x section" aria-labelledby="work-title">
        <div className="mb-16 flex items-end justify-between gap-6 sm:mb-24">
          <div>
            <Reveal variant="ui">
              <SectionLabel>Selected work</SectionLabel>
            </Reveal>
            <Reveal as="h2" variant="words" id="work-title" className={`${h2} mt-6`}>
              <SplitWords segments={["Products, explained in motion."]} />
            </Reveal>
          </div>
          <Reveal variant="ui" delay={300} className="hidden font-mono text-sm text-mute sm:block">
            ({String(visibleProjects.length).padStart(2, "0")})
          </Reveal>
        </div>

        {featured && (
          <Reveal variant="card">
            <ProjectCard project={featured} index={0} poster={featured.poster ?? metas[0].thumbnail} featured />
          </Reveal>
        )}
        <div className="mt-24 grid gap-x-10 gap-y-20 md:grid-cols-2 lg:gap-x-16 lg:gap-y-32">
          {rest.map((p, i) => {
            // An odd project out closes the grid at full width instead of sitting alone.
            const wide = rest.length % 2 === 1 && i === rest.length - 1;
            return (
              <Reveal key={p.slug} variant="card" delay={wide ? 0 : (i % 2) * 140} className={wide ? "md:col-span-2" : ""}>
                <ProjectCard project={p} index={i + 1} poster={p.poster ?? metas[i + 1].thumbnail} featured={wide} />
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="band-dark mt-[clamp(7rem,16vw,14rem)] py-[clamp(6rem,12vw,10rem)]" aria-labelledby="services-title">
        <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <Reveal variant="ui">
            <SectionLabel>What I do</SectionLabel>
          </Reveal>
          <Reveal as="h2" variant="words" id="services-title" className={`${h2} max-w-[22ch]`}>
            <SplitWords
              segments={[
                "I help brands make complex products and ideas ",
                { text: "easier to understand through motion.", className: "text-mute" },
              ]}
            />
          </Reveal>
        </div>

        <ul className="mt-20 border-t border-line sm:mt-28">
          {site.services.map((s) => (
            <li key={s.outcome} className="service-row group border-b border-line">
              <div className="grid gap-5 py-10 sm:py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
                <Reveal as="h3" variant="heading" className="font-display text-[clamp(1.375rem,2.2vw,2rem)] transition-colors duration-500 group-hover:text-volt">
                  {s.outcome}
                </Reveal>
                <div className="grid gap-5 sm:grid-cols-[1.3fr_1fr] sm:gap-12 lg:pt-1">
                  <Reveal as="p" delay={120} className="leading-relaxed text-mute">
                    {s.body}
                  </Reveal>
                  <Reveal as="ul" variant="ui" delay={220} className="service-items space-y-1 font-mono text-xs uppercase leading-6 tracking-[0.14em] text-mute">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </Reveal>
                </div>
              </div>
            </li>
          ))}
        </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container-x section pb-32 sm:pb-48" aria-labelledby="contact-title">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          {/* Left: pitch + direct links */}
          <div className="min-w-0">
            <Reveal variant="ui">
              <SectionLabel>Contact</SectionLabel>
            </Reveal>
            <Reveal as="h2" variant="words" id="contact-title" className="font-display mt-8 max-w-[16ch] text-[clamp(2.25rem,4.2vw,4rem)]">
              <SplitWords segments={["Building something? Let’s explain it", { text: ".", className: "text-volt" }]} />
            </Reveal>

            <Reveal variant="text" delay={150} className="mt-12">
              <EnquiryLink className="group flex items-center gap-4 rounded-none border border-line bg-surface/60 p-5 transition-colors hover:border-bone/25">
                <span className="grid size-12 shrink-0 place-items-center rounded-none bg-volt/10 text-volt">
                  <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
                    <path d="M3 5.5l7 5 7-5" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Email</span>
                  <span className="mt-1 block truncate text-[17px] font-medium text-bone">{site.email}</span>
                </span>
                <ArrowIcon className="size-4 shrink-0 text-mute transition-[color,translate] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt" />
              </EnquiryLink>
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 flex items-center gap-4 rounded-none border border-line bg-surface/60 p-5 transition-colors hover:border-bone/25"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-none bg-gold/10 text-gold">
                  <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <rect x="2.5" y="4" width="15" height="13" rx="2" />
                    <path d="M2.5 8h15M6.5 2.5v3M13.5 2.5v3" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Book a call</span>
                  <span className="mt-1 block truncate text-[17px] font-medium text-bone">Pick a time that works for you</span>
                </span>
                <ArrowIcon className="size-4 shrink-0 text-mute transition-[color,translate] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt" />
              </a>
            </Reveal>

            <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
              {site.socials.map((s, i) => (
                <Reveal as="li" key={s.href} variant="ui" delay={200 + i * 60}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-none border border-line bg-surface/60 px-5 py-5 text-[15px] font-medium text-bone transition-colors hover:border-bone/25"
                  >
                    {s.label}
                    <ArrowIcon className="size-4 text-mute transition-[color,translate] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt" />
                  </a>
                </Reveal>
              ))}
            </ul>

            <Reveal variant="section" delay={250} className="mt-14">
              <AvailabilityTicker label={site.availabilityLabel} items={site.opportunities} size="md" />
            </Reveal>
          </div>

          {/* Right: project brief form, with the robot hovering above it */}
          <div className="flex min-w-0 flex-col">
            <Reveal variant="section" delay={300} className="mr-6 w-24 self-end sm:mr-10 sm:w-28">
              <Robot greeting="Let’s build something" />
            </Reveal>
            <Reveal variant="section" delay={150} className="mt-8">
              <div id="start" className="scroll-mt-32 rounded-none border border-line bg-surface/60 p-6 sm:p-10">
                <ProjectForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
