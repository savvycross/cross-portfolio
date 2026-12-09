import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-wrap items-center justify-between gap-4 py-10 text-[13px] text-mute">
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
      <a href="#main" className="transition-colors hover:text-bone">
        Back to top ↑
      </a>
      </div>
    </footer>
  );
}
