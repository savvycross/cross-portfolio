// One entry per client. The homepage groups projects by `client` into one row
// per brand, and the story paragraph at the top links brand names to these.
//
// Every field is optional:
//   logo   square logo in /public/logos (e.g. "/logos/aster.jpg"), edge to edge.
//          Without one, the brand's first video thumbnail is used as its little tile.
//   color  brand colour for the name in the story paragraph (e.g. "#6c5ce7").
//          Without one, the name is set in bold black.
//   stat   one proof point for the brand's row, e.g. { value: "1M+", label: "views on X" }.
//          Without one, the row shows how many videos it holds.
//   url    the brand's website.

export type Brand = {
  logo?: string;
  color?: string;
  stat?: { value: string; label: string };
  url?: string;
};

/**
 * The brands that lead the homepage, in this order: they get their own work rows
 * and the "worked with" strip. Every other project goes into the "All videos" row.
 * A top brand with no projects yet still gets a row, marked "Coming soon".
 */
export const topBrands = ["Aster", "CircuitX", "Flap", "Sendana", "Bachs", "SP3ND"];

export const brands: Record<string, Brand> = {
  Aster: { logo: "/logos/aster.jpg" },
  // Every CircuitX video since launch. Add a milestone as `stat`, e.g. { value: "$XM+", label: "volume" }.
  CircuitX: { logo: "/logos/circuitx.png", url: "https://circuitx.trade" },
  Flap: { logo: "/logos/flap.jpg" },
  // Mentioned in the intro (recognised CircuitX); not a client, so not in topBrands.
  Helius: { logo: "/logos/helius.jpg", url: "https://www.helius.dev" },
  // Concept intros (not clients): named in the intro, videos sit in "All videos".
  Nillion: { logo: "/logos/nillion.jpg" },
  Gemini: { logo: "/logos/gemini.jpg", url: "https://www.gemini.com" },
  Pons: { logo: "/logos/pons.jpg", url: "https://ponsfamily.com" },
  Sendana: { logo: "/logos/sendana.png" },
  // No public videos yet: shows as "Coming soon" until a project with client "Bachs" is added.
  Bachs: { logo: "/logos/bachs.svg", url: "https://bachs.io" },
  SP3ND: { logo: "/logos/sp3nd.jpg" },
  Noise: {},
  Klava: {},
  nilGPT: {},
  Hedge: {},
  Wordsmith: {},
};
