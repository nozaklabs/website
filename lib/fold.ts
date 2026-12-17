// The Nozaklabs mark, "Fold": one strip of width w, folded twice at angle th.
// Upright it reads N; turned a quarter it reads Z. This module holds the drawing
// (geometry and SVG markup) so the server can render the still mark and the
// client (app/components/site-motion.ts) can animate the same elements.
// Colours come from CSS variables (--m1.. in globals.css), never from here.

export type Pt = [number, number];

export const FOLD = { w: 20, th: 40, W: 100 } as const;

export interface FoldGeom {
  W: number; H: number; w: number; a: number;
  A: Pt; B: Pt; C: Pt; A2: Pt; B2: Pt;
  s1: Pt[]; s2: Pt[]; diag: Pt[]; t1: Pt[]; t2: Pt[]; sh1: Pt[]; sh2: Pt[];
  s1m: Pt[]; s2m: Pt[]; M1: Pt; M2: Pt;
}

export function foldGeom(): FoldGeom {
  const { W, w, th } = FOLD;
  const r = (th * Math.PI) / 180;
  const t = Math.tan(r / 2);
  const cot = 1 / Math.tan(r);
  const a = w * t;
  const H = a + (W - w) * cot;
  const im = (p: Pt): Pt => [W - p[0], H - p[1]];
  const A: Pt = [0, a];
  const B: Pt = [w, 0];
  const C: Pt = [w, a + w * cot];
  // Ends are cut parallel to the folds.
  const s1: Pt[] = [A, B, [w, H - a], [0, H]];
  const sh: Pt[] = [A, C, [w, C[1] + 10], [0, a + 10]];
  const s1m: Pt[] = [[0, a + 5], [w, C[1] + 5], [w, H - a], [0, H]];
  return {
    W, H, w, a, A, B, C, A2: im(A), B2: im(B),
    s1, s2: s1.map(im), diag: [A, B, im(A), im(B)],
    t1: [A, B, C], t2: [A, B, C].map(im),
    sh1: sh, sh2: sh.map(im), s1m, s2m: s1m.map(im),
    M1: [w / 2, a / 2], M2: [W - w / 2, H - a / 2],
  };
}

const f = (n: number) => n.toFixed(2);
const P = (a: Pt[]) => a.map((p) => `${f(p[0])},${f(p[1])}`).join(" ");

export function foldViewBox(pad = 5): string {
  const g = foldGeom();
  const S = Math.max(g.W, g.H) + pad * 2;
  return `${f(-(S - g.W) / 2)} ${f(-(S - g.H) / 2)} ${f(S)} ${f(S)}`;
}

export interface FoldMarkupOptions {
  /** Unique per instance on a page: gradient and clip ids are built from it. */
  id: string;
  /** One flat colour (a CSS colour or var()), for small sizes. */
  mono?: string;
  /** Construction guides and dimensions, for the hero figure. */
  guides?: boolean;
  /** The glint that travels along the strip. */
  light?: boolean;
}

export function foldMarkup({ id, mono, guides, light }: FoldMarkupOptions): string {
  const g = foldGeom();
  const { W, H, w } = g;
  if (mono) {
    return `<g style="fill:${mono}"><polygon points="${P(g.s1m)}"/><polygon points="${P(g.s2m)}"/><polygon points="${P(g.diag)}"/></g>`;
  }
  const stop = (off: number, v: string, op?: number) =>
    `<stop offset="${off}" style="stop-color:var(--${v})"${op == null ? "" : ` stop-opacity="${op}"`}/>`;
  let h =
    `<defs><linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${f(H)}">${stop(0, "m1")}${stop(1, "m1b")}</linearGradient>` +
    `<linearGradient id="${id}d" gradientUnits="userSpaceOnUse" x1="${f(g.M1[0])}" y1="${f(g.M1[1])}" x2="${f(g.M2[0])}" y2="${f(g.M2[1])}">${stop(0, "m2")}${stop(0.5, "m2b")}${stop(1, "m2")}</linearGradient>` +
    `<linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1">${stop(0, "msh", 0.42)}${stop(1, "msh", 0)}</linearGradient>` +
    `<linearGradient id="${id}b" x1="0" y1="1" x2="0" y2="0">${stop(0, "msh", 0.42)}${stop(1, "msh", 0)}</linearGradient>` +
    `<clipPath id="${id}c"><polygon points="${P(g.s1)}"/><polygon points="${P(g.s2)}"/><polygon points="${P(g.diag)}"/></clipPath></defs>`;
  if (guides) {
    const ex = (p: Pt, q: Pt, k: number): Pt => [p[0] + (p[0] - q[0]) * k, p[1] + (p[1] - q[1]) * k];
    const e1 = ex(g.A, g.B, 1.3), e2 = ex(g.B, g.A, 1.3), e3 = ex(g.A2, g.B2, 1.3), e4 = ex(g.B2, g.A2, 1.3);
    h +=
      `<g class="g-guides"><circle class="g-ticks" cx="${f(W / 2)}" cy="${f(H / 2)}" r="80" stroke-width="3" stroke-dasharray=".5 5.085" opacity=".5"/>` +
      `<g stroke-dasharray="2 2" opacity=".6"><rect width="${W}" height="${f(H)}"/><path d="M${P([e1, e2])}M${P([e3, e4])}M${f(w / 2)} ${f(H + 8)}L${P([g.M1, g.M2])} ${f(W - w / 2)} -8"/></g></g>` +
      `<g class="g-dims"><path d="M0 ${f(H + 13)}H${w}M0 ${f(H + 10)}v6M${w} ${f(H + 10)}v6M${W + 13} 0V${f(H)}M${W + 10} 0h6M${W + 10} ${f(H)}h6"/>` +
      `<text x="${w / 2}" y="${f(H + 24)}" text-anchor="middle">w ${w}</text><text x="${W + 18}" y="${f(H / 2)}">H ${Math.round(H)}</text><text x="${w + 5}" y="${f(g.a + 12)}">${FOLD.th}°</text>` +
      `<text class="frd" x="-30" y="-20">fold 100%</text><text class="frz" x="-30" y="-12">reads N</text></g>` +
      `<g class="cross"><line class="chx" y1="-40" y2="${f(H + 40)}"/><line class="chy" x1="-40" x2="${W + 40}"/></g>`;
  }
  h +=
    `<g class="ft"><g class="fo" fill="none" style="stroke:var(--text);opacity:0" stroke-width=".8" stroke-linejoin="round"><polygon pathLength="1" points="${P(g.s1)}"/><polygon pathLength="1" points="${P(g.diag)}"/><polygon pathLength="1" points="${P(g.s2)}"/></g>` +
    `<g class="fi"><polygon fill="url(#${id}s)" points="${P(g.s1)}"/><polygon fill="url(#${id}a)" points="${P(g.sh1)}"/></g>` +
    `<g class="f1"><g class="f2"><polygon fill="url(#${id}s)" points="${P(g.s2)}"/><polygon fill="url(#${id}b)" points="${P(g.sh2)}"/><polygon class="fd" style="fill:var(--msh)" opacity="0" points="${P(g.s2)}"/></g>` +
    `<polygon fill="url(#${id}d)" points="${P(g.diag)}"/><polygon style="fill:var(--m3)" points="${P(g.t1)}"/><polygon style="fill:var(--m3)" points="${P(g.t2)}"/><polygon class="fd" style="fill:var(--msh)" opacity="0" points="${P(g.diag)}"/></g>`;
  if (light) {
    h += `<path class="fl" fill="none" style="stroke:var(--glint)" stroke-opacity=".8" stroke-width="${f(w * 0.9)}" pathLength="1" stroke-dasharray=".09 1" stroke-dashoffset=".09" clip-path="url(#${id}c)" d="M${f(w / 2)} ${f(H)}L${P([g.M1, g.M2])} ${f(W - w / 2)} 0"/>`;
  }
  return h + "</g>";
}
