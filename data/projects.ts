// Project content. Order here = order on the site.
// To add a project, copy an entry and fill in what you have — every optional field
// can be left out and its section simply won't render.

export type MediaItem = {
  /** Image path in /public or full URL, or a Vimeo URL (set type: "video"). */
  src: string;
  alt: string;
  type?: "image" | "video";
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Who it was for. Leave out for self-initiated/concept work. */
  client?: string;
  categories: string[];
  year?: number;
  role: string;
  tools?: string[];
  /** One or two sentences shown on cards and at the top of the project page. */
  summary: string;
  /** Optional bullet points of what the work covers. */
  highlights?: string[];
  /** Full project video (Vimeo URL). */
  video: string;
  /** Optional link to where the video was posted on X. Shown as "View on X". */
  xUrl?: string;
  /** Optional 3–6s Vimeo clip for hover previews. Falls back to the full video. */
  preview?: string;
  /** Optional poster override. Falls back to the Vimeo thumbnail. */
  poster?: string;
  /** Concept / self-initiated work, labelled as such. */
  concept?: boolean;
  /**
   * public — shown normally
   * nda    — listed, but no video or media is shown
   * hidden — not shown anywhere
   */
  visibility: "public" | "nda" | "hidden";
  /** Styleframes, storyboards, UI exploration, breakdowns. Only add approved assets. */
  process?: MediaItem[];
  /** Still frames and supporting visuals. Only add approved assets. */
  gallery?: MediaItem[];
  /** Extra Vimeo videos for the same project, shown under "More videos". */
  videos?: MediaItem[];
};

export const projects: Project[] = [
  {
    slug: "aster-open-a-position",
    title: "Aster · Open a Position",
    client: "Aster",
    categories: ["Product Motion"],
    role: "Motion Designer",
    summary: "Motion design for Aster, showing how to open a position.",
    video: "https://vimeo.com/1252824289",
    xUrl: "https://x.com/Aster_DEX/status/2120109538896753119",
    visibility: "public",
  },
  {
    slug: "aster-in-bangkok",
    title: "Aster in Bangkok",
    client: "Aster",
    categories: ["Product Motion"],
    role: "Motion Designer",
    summary: "Motion design for Aster in Bangkok.",
    video: "https://vimeo.com/1252825907",
    xUrl: "https://x.com/Aster_DEX/status/2122963096587428330",
    visibility: "public",
  },
  {
    slug: "showreel-2026-jan-june",
    title: "2026 (Jan–June) Showreel",
    categories: ["Showreel"],
    role: "Motion Designer",
    year: 2026,
    summary: "A cut of my motion work from January to June 2026.",
    video: "https://vimeo.com/1230727683",
    visibility: "public",
  },
  {
    slug: "pons",
    title: "Pons Intro",
    client: "Pons",
    categories: ["Web3", "Launchpad", "Concept"],
    role: "Motion Designer",
    year: 2026,
    summary: "A concept intro for Pons, the token launchpad on Robinhood Chain.",
    video: "https://vimeo.com/1253984264",
    concept: true,
    visibility: "public",
  },
  {
    slug: "noise",
    title: "Noise",
    client: "Noise",
    categories: ["Product Motion"],
    role: "Motion Designer",
    summary: "Motion design work for Noise.",
    video: "https://vimeo.com/1252827804",
    visibility: "public",
  },
  {
    slug: "flap-invitation",
    title: "Flap Invitation",
    client: "Flap",
    categories: ["Product Motion"],
    role: "Motion Designer",
    summary: "An invitation piece for Flap.",
    video: "https://vimeo.com/1252828740",
    xUrl: "https://x.com/irene_cc06/status/2124728451190190305",
    visibility: "public",
  },
  {
    slug: "flap-in-bangkok",
    title: "Flap in Bangkok",
    client: "Flap",
    categories: ["Product Motion"],
    role: "Motion Designer",
    summary: "Motion design for Flap in Bangkok.",
    video: "https://vimeo.com/1252828706",
    xUrl: "https://x.com/flapdotsh/status/2126211328159449094",
    visibility: "public",
  },
  {
    slug: "sendana-launch",
    title: "Sendana Launch",
    client: "Sendana",
    categories: ["Fintech", "Product Launch"],
    year: 2026,
    role: "Motion Designer",
    summary: "The launch video for Sendana: a virtual US bank account for people who earn from abroad.",
    video: "https://vimeo.com/1253955203",
    xUrl: "https://x.com/SendanaGlobal/status/2062173709713199421",
    visibility: "public",
  },
  {
    slug: "sendana",
    title: "Sendana · Direct-to-Bank",
    client: "Sendana",
    categories: ["Fintech", "Product Motion"],
    year: 2026,
    role: "Motion Designer",
    tools: ["After Effects", "Figma", "Illustrator"],
    summary:
      "Product-focused motion work for Sendana, a financial platform built for freelancers, remote workers and content creators.",
    highlights: ["Product explainer", "Direct-To-Bank feature video", "UI / product animation"],
    video: "https://vimeo.com/1230687021",
    xUrl: "https://x.com/SendanaGlobal/status/2079584940790800694",
    visibility: "public",
  },
  {
    slug: "sp3nd",
    title: "SP3ND",
    client: "SP3ND",
    categories: ["Fintech", "Crypto", "Product Motion"],
    year: 2025,
    role: "Motion Designer",
    tools: ["After Effects", "Figma", "Illustrator"],
    summary:
      "Motion design for SP3ND, a crypto shopping product built around spending USDC on Solana.",
    highlights: [
      "Paste → Pay → Delivered",
      "USDC payments",
      "Zero SP3ND charges",
      "Beta Access NFT",
      "Leaderboard",
      "Bitget Wallet integration",
    ],
    video: "https://vimeo.com/1230727075",
    visibility: "public",
  },
  {
    slug: "klava",
    title: "Klava",
    client: "Klava",
    categories: ["Fintech", "Product Motion"],
    role: "Motion Designer",
    tools: ["Figma", "After Effects"],
    summary: "Motion design for Klava, a savings product focused on a younger audience.",
    video: "https://vimeo.com/1230688856",
    visibility: "public",
  },
  {
    slug: "nilgpt",
    title: "nilGPT",
    client: "nilGPT",
    categories: ["AI", "Web3", "Product Motion"],
    role: "Motion Designer",
    summary: "Motion design focused on communicating an AI product concept.",
    video: "https://vimeo.com/1230726887",
    visibility: "public",
  },
  {
    slug: "hedge",
    title: "Hedge",
    client: "Hedge",
    categories: ["Fintech", "Web3", "Product Motion"],
    role: "Motion Designer",
    summary: "Product-focused motion work for Hedge.",
    video: "https://vimeo.com/1230689665",
    visibility: "public",
  },
  {
    slug: "eatora",
    title: "Eatora",
    categories: ["AI", "Food", "Product Concept"],
    role: "Motion Designer",
    summary:
      "A concept project exploring AI-assisted food discovery and decision-making.",
    video: "https://vimeo.com/1230690187",
    concept: true,
    visibility: "public",
  },
  {
    slug: "wordsmith",
    title: "Wordsmith",
    client: "Wordsmith",
    categories: ["Brand", "Product", "Motion Design"],
    role: "Motion Designer",
    summary: "Motion design work for Wordsmith.",
    video: "https://vimeo.com/1230728560",
    visibility: "public",
  },
  {
    slug: "nillion",
    title: "Nillion",
    client: "Nillion",
    categories: ["AI", "Web3", "Technology"],
    role: "Motion Designer",
    summary: "Motion design work created around Nillion’s technology and product ecosystem.",
    video: "https://vimeo.com/1230726751",
    visibility: "public",
    concept: true,
  },
  {
    slug: "nillion-logo-animation",
    title: "Nillion Logo Animation",
    client: "Nillion",
    categories: ["Logo Animation", "Web3"],
    year: 2025,
    role: "Motion Designer",
    summary: "A self-initiated logo animation for Nillion.",
    video: "https://vimeo.com/1253953731",
    xUrl: "https://x.com/0xCrosss/status/1985709387181126077",
    concept: true,
    visibility: "public",
  },
];

export const visibleProjects = projects.filter((p) => p.visibility !== "hidden");

export function getProject(slug: string) {
  return visibleProjects.find((p) => p.slug === slug);
}
