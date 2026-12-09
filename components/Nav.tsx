import Link from "next/link";
import { site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Contact" },
];

/** Quiet header: name and handle on the left, a few links and the theme switch on the right. */
export function Nav() {
  return (
    <header className="border-b border-line">
      <nav aria-label="Main" className="container-x flex h-[var(--header)] items-center justify-between gap-6">
        <Link href="/" className="text-[15px] font-semibold tracking-[-0.01em] text-bone">
          {site.name} <span className="font-normal text-mute">{site.handle}</span>
        </Link>
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[14px] text-soft transition-colors hover:text-bone">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
