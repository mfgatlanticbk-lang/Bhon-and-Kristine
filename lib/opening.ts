// Colours of the opening envelope (dashboard → Opening → Envelope colors). The SVG artwork in components/IntroScene.tsx
// is drawn from the palette built here; light and dark tones are derived from the chosen colours.

export const OPENING_COLORS: { key: string; label: string; hint: string; def: string }[] = [
  { key: "envelope", label: "Envelope", hint: "The paper of the envelope and its flap", def: "#b65f3d" },
  { key: "stripe1", label: "Liner stripe 1", hint: "Dark stripe inside the envelope", def: "#e8d2b8" },
  { key: "stripe2", label: "Liner stripe 2", hint: "Light stripe inside the envelope", def: "#f5ebdd" },
  { key: "petal", label: "Liner flowers", hint: "Peonies and leaves printed on the liner", def: "#d18a68" },
  { key: "ink", label: "Flower outlines", hint: "Line drawing of the liner flowers", def: "#a77b54" },
  { key: "seal", label: "Wax seal", hint: "The seal that cracks open", def: "#b65f3d" },
];

const HEX = /^#[0-9a-f]{6}$/i;

// Bouquets included with the site (public/decoration). Tall ones hang down the envelope's side automatically.
export const BOUQUETS: [src: string, name: string, tall: boolean][] = [
  ["/decoration/flower-deco.webp", "Terracotta & champagne roses", false],
];
/** The envelope's bouquet. Bouquets of the earlier template (no longer in public/decoration) that a dashboard save may still
 *  hold mean "the default" now, so the envelope never shows a missing picture. */
const RETIRED = new Set(["/decoration/corner-deco.webp", "/decoration/bottom-left-deco.webp", "/decoration/left-corner.webp", "/decoration/peony-corner.webp", "/decoration/orchid-calla.webp", "/decoration/peony-bouquet.webp", "/decoration/bottomleft.webp", "/decoration/rose-corner.webp"]);
export const bouquetSrc = (v: string | undefined, def: string) => (v && RETIRED.has(v) ? def : v ?? def);
/** The wax seal picture. Earlier seals that a dashboard save may still hold mean "the default" now. */
const RETIRED_SEALS = new Set(["/monogram/seal.webp"]);
export const sealSrc = (v: string | undefined, def: string) => (v && RETIRED_SEALS.has(v) ? def : v ?? def);
/** Seals included with the site (public/monogram). */
export const SEALS: [src: string, name: string][] = [["/monogram/sealwaxnew.webp", "Terracotta & gold"]];

/** Blend a #rrggbb colour toward white (t > 0) or black (t < 0). */
export function tint(hex: string, t: number): string {
  const n = parseInt(hex.slice(1), 16);
  const to = t > 0 ? 255 : 0, k = Math.abs(t);
  const ch = (v: number) => Math.round(v + (to - v) * k).toString(16).padStart(2, "0");
  return `#${ch(n >> 16)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
}

/** Multiply a #rrggbb colour's channels (keeps a red a red when lightening it, unlike blending with white). */
const scale = (hex: string, f: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.min(255, Math.round(v * f)).toString(16).padStart(2, "0");
  return `#${ch(n >> 16)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
};

export type OpeningPalette = ReturnType<typeof openingPalette>;

/** Colours for the envelope artwork; light and dark tones are derived from the chosen (or default) colours. */
export function openingPalette(colors: Record<string, string> | undefined) {
  const set = (k: string) => { const v = colors?.[k]; return v && HEX.test(v) ? v.toLowerCase() : null; };
  const def = (k: string) => OPENING_COLORS.find((c) => c.key === k)!.def;
  const env = set("envelope") ?? def("envelope"), petal = set("petal") ?? def("petal"), seal = set("seal") ?? def("seal");
  return {
    env,
    envLight: tint(env, 0.05),
    envLighter: tint(env, 0.08),
    envShade: tint(env, -0.07),
    envDeep: tint(env, -0.11),
    edge: tint(env, 0.45),
    stripe1: set("stripe1") ?? def("stripe1"),
    stripe2: set("stripe2") ?? def("stripe2"),
    petal,
    petalLight: tint(petal, 0.2),
    ink: set("ink") ?? def("ink"),
    waxHi: scale(seal, 1.48),
    wax: seal,
    waxDark: scale(seal, 0.52),
    waxIn1: scale(seal, 0.74),
    waxIn2: scale(seal, 1.05),
  };
}
