import Image, { type StaticImageData } from "next/image";

/**
 * A small picture that sits inside a line of text, at the height of the letters
 * ("helping [picture] fintech brands"). Decorative: the sentence reads fine without it.
 */
export function Chip({ src, round }: { src: string | StaticImageData | null | undefined; round?: boolean }) {
  if (!src) return null;
  return (
    <span className="chip" data-shape={round ? "round" : undefined} aria-hidden="true">
      <Image src={src} alt="" fill sizes="120px" />
    </span>
  );
}

/** An emoji set into a sentence the same way. */
export function Emoji({ children }: { children: string }) {
  return (
    <span className="chip-emoji" aria-hidden="true">
      {children}
    </span>
  );
}
