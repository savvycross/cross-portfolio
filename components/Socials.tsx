import { siBehance, siInstagram, siTelegram, siX } from "simple-icons";
import { site } from "@/data/site";

// LinkedIn isn't in the icon set, so its mark is drawn here.
const linkedin =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

const paths: Record<string, string> = {
  LinkedIn: linkedin,
  X: siX.path,
  Instagram: siInstagram.path,
  Behance: siBehance.path,
  Telegram: siTelegram.path,
};

const btn =
  "grid size-11 place-items-center rounded-full bg-surface text-bone transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-card hover:shadow-[var(--shadow)]";

/** Round icon buttons: email, booking link, then every social in data/site.ts. */
export function Socials({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      <li>
        <a href={`mailto:${site.email}`} className={btn} aria-label="Email" title="Email">
          <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
            <path d="M3 5.5l7 5 7-5" strokeLinejoin="round" />
          </svg>
        </a>
      </li>
      <li>
        <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={btn} aria-label="Book a call" title="Book a call">
          <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="2.5" y="4" width="15" height="13" rx="2" />
            <path d="M2.5 8h15M6.5 2.5v3M13.5 2.5v3" strokeLinecap="round" />
          </svg>
        </a>
      </li>
      {site.socials.map((s) =>
        paths[s.label] ? (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className={btn} aria-label={s.label} title={s.label}>
              <svg viewBox="0 0 24 24" className="size-[17px]" fill="currentColor" aria-hidden="true">
                <path d={paths[s.label]} />
              </svg>
            </a>
          </li>
        ) : null,
      )}
    </ul>
  );
}
