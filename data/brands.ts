// One entry per client. The homepage groups projects by `client` into one row
// per brand, and the story paragraph at the top links brand names to these.
//
// Every field is optional:
//   logo   square logo in /public/logos (e.g. "/logos/aster.svg"). Without one,
//          the brand's first video thumbnail is used as its little tile.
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

export const brands: Record<string, Brand> = {
  Aster: {},
  Noise: {},
  Flap: {},
  Sendana: {},
  SP3ND: {},
  Klava: {},
  nilGPT: {},
  Hedge: {},
  Wordsmith: {},
  Nillion: {},
};
