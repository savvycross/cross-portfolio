import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { brands } from "@/data/brands";

export type BrandTile = { src: string | null; kind: "logo" | "thumb" | "icon" };

const TOKEN = /(\*\*[^*]+\*\*|\[\[[^\]]+\]\]|\{\{[^}]+\}\})/;

/**
 * The opening paragraph. Plain words are grey; **bold** is ink; [[Brand]] gets
 * its tile and colour; {{Tag}} is a small highlighted link to the contact form.
 * Every piece carries an index so it can rise in after the one before it.
 */
export function Story({ paragraphs, tiles }: { paragraphs: string[]; tiles: Record<string, BrandTile> }) {
  let t = 0;
  const step = (): CSSProperties => ({ "--t": t++ } as CSSProperties);

  const render = (text: string): ReactNode[] => {
    // Punctuation right after a name ("Aster," / "fintech.") travels with it, so it never wraps alone.
    const parts = text.split(TOKEN);
    const tails: string[] = [];
    for (let k = 1; k < parts.length; k++) {
      const m = TOKEN.test(parts[k - 1]) ? parts[k].match(/^[,.;:!?)]+/) : null;
      tails[k - 1] = m ? m[0] : "";
      if (m) parts[k] = parts[k].slice(m[0].length);
    }
    return parts.flatMap((part, i): ReactNode[] => {
      const tail = tails[i] ? <span className="text-mute">{tails[i]}</span> : null;
      if (!part) return [];
      if (part.startsWith("**")) {
        return [
          <span key={i} data-t style={step()}>
            <b>{part.slice(2, -2)}</b>
            {tail}
          </span>,
        ];
      }
      if (part.startsWith("[[")) {
        const name = part.slice(2, -2);
        const tile = tiles[name];
        const color = brands[name]?.color;
        return [
          <span key={i} className="brand" data-t style={step()}>
            {tile?.src && (
              <span className="chip" data-kind={tile.kind} aria-hidden="true">
                <Image src={tile.src} alt="" fill sizes="64px" />
              </span>
            )}
            <b style={color ? { color } : undefined}>{name}</b>
            {tail}
          </span>,
        ];
      }
      if (part.startsWith("{{")) {
        return [
          <a key={i} href="#contact" className="pill" data-t style={step()}>
            {part.slice(2, -2)}
            <span aria-hidden="true" className="text-[0.7em] opacity-60">↗</span>
          </a>,
          tail && <span key={`${i}-t`}>{tail}</span>,
        ];
      }
      // Plain words: each rises on its own; spaces stay as real text so lines wrap naturally.
      return part.split(/(\s+)/).map((w, j) =>
        !w ? null : /^\s+$/.test(w) ? w : (
          <span key={`${i}-${j}`} data-t style={step()}>
            {w}
          </span>
        ),
      );
    });
  };

  return (
    <div className="story space-y-5 text-[clamp(1.375rem,2.35vw,1.9rem)] leading-[1.45]">
      {paragraphs.map((p, i) => (
        <p key={i}>{render(p)}</p>
      ))}
    </div>
  );
}
