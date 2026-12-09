import Link from "next/link";
import { site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Contact" },
];

/**
 * Floating header: a rounded bar that hovers just below the top of the screen
 * and stays there while the page scrolls underneath it.
 */
export function Nav() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Main"
        className="nav-float mx-auto flex h-14 max-w-[calc(var(--max)+2rem)] items-center justify-between gap-4 rounded-full pl-5 pr-2 sm:pl-6"
      >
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
