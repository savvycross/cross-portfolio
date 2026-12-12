import Link from "next/link";
import { site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Contact" },
];

/**
 * Header: a straight, full-width bar pinned to the top of the screen. It is
 * see-through and blurred, so the page scrolls underneath it.
 */
export function Nav() {
  return (
    <header className="nav-bar sticky top-0 z-50">
      <nav aria-label="Main" className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="truncate text-[15px] font-semibold tracking-[-0.01em] text-bone">
          {site.name} <span className="hidden font-normal text-mute min-[400px]:inline">{site.handle}</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="rounded-full px-3.5 py-2 text-[14px] text-soft transition-colors hover:bg-surface hover:text-bone">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="rounded-full px-3.5 py-2 text-[14px] text-soft transition-colors hover:bg-surface hover:text-bone">
                Resume
              </a>
            </li>
          </ul>
          <Link
            href="/#start"
            className="hidden rounded-full bg-bone px-4 py-2 text-[14px] font-medium text-ink transition-transform hover:-translate-y-px md:block"
          >
            Start a project
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
