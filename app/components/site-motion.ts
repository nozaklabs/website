// All motion on the site, as progressive enhancement over server-rendered markup.
// Nothing here is needed to read the page: text is never hidden, and with
// prefers-reduced-motion everything rests in its finished state.
//
// - Fold marks fold into place, turn N to Z and back, and refold with the scroll.
// - Headings are drafted as an outline, then inked word by word.
// - Line work with [data-scrub] gets --p (0..1) from its position in the viewport.
// - Ambient CSS animation pauses while its section (.sec-watch) is off screen.

import { foldGeom, type Pt } from "@/lib/fold";

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const back = (t: number) => {
  const s = 1.5;
  const u = t - 1;
  return 1 + (s + 1) * u * u * u + s * u * u;
};

/** Scale by k across the line through p and r: a fold seen from above. */
function creaseMatrix(k: number, p: Pt, r: Pt): string {
  const dx = r[0] - p[0];
  const dy = r[1] - p[1];
  const l = Math.hypot(dx, dy);
  const nx = -dy / l;
  const ny = dx / l;
  const a = 1 + (k - 1) * nx * nx;
  const b = (k - 1) * nx * ny;
  const d = 1 + (k - 1) * ny * ny;
  const e = p[0] - (a * p[0] + b * p[1]);
  const g = p[1] - (b * p[0] + d * p[1]);
  return `matrix(${[a, b, b, d, e, g].map((n) => n.toFixed(4)).join(" ")})`;
}

class FoldAnim {
  private g = foldGeom();
  private fo: SVGElement | null;
  private fi: SVGElement | null;
  private f1: SVGElement | null;
  private f2: SVGElement | null;
  private ft: SVGElement | null;
  private fd: SVGElement[];
  private fl: SVGElement | null;
  private rd: SVGElement | null;
  private rz: SVGElement | null;
  private st = { olp: 1, ol: 0, ink: 1, k1: 1, k2: 1, sc: 0, rot: 0, raf: 0, tm: 0, t0: 0, sp: 1 };
  private turn: boolean;
  reduced = false;

  constructor(private svg: SVGSVGElement) {
    const q = (s: string) => svg.querySelector<SVGElement>(s);
    this.fo = q(".fo");
    this.fi = q(".fi");
    this.f1 = q(".f1");
    this.f2 = q(".f2");
    this.ft = q(".ft");
    this.fl = q(".fl");
    this.rd = q(".frd");
    this.rz = q(".frz");
    this.fd = Array.from(svg.querySelectorAll<SVGElement>(".fd"));
    this.turn = svg.dataset.turn !== undefined;
  }

  private render() {
    const { st, g } = this;
    const k2 = Math.min(st.k2, 1 - clamp(st.sc * 2));
    const k1 = Math.min(st.k1, 1 - clamp(st.sc * 2 - 1));
    if (this.fo) {
      this.fo.style.opacity = String(st.ol);
      this.fo.style.strokeDashoffset = String(1 - st.olp);
    }
    if (this.fi) this.fi.style.opacity = String(st.ink);
    if (this.f1) {
      this.f1.style.display = k1 < 0.004 ? "none" : "";
      this.f1.setAttribute("transform", creaseMatrix(k1, g.A, g.B));
    }
    if (this.f2) {
      this.f2.style.display = k2 < 0.004 ? "none" : "";
      this.f2.setAttribute("transform", creaseMatrix(k2, g.A2, g.B2));
    }
    this.fd[0]?.setAttribute("opacity", (clamp(1 - k2) * 0.6).toFixed(3));
    this.fd[1]?.setAttribute("opacity", (clamp(1 - k1) * 0.6).toFixed(3));
    if (this.fl) this.fl.style.opacity = k1 >= 1 && k2 >= 1 && st.ol <= 0 ? "1" : "0";
    if (this.rd) this.rd.textContent = `fold ${Math.round(clamp((k1 + k2) / 2) * 100)}%`;
    if (this.rz) this.rz.textContent = st.rot > 45 ? "reads Z" : "reads N";
    if (this.turn) this.svg.style.transform = st.rot > 0.01 ? `rotate(${st.rot.toFixed(3)}deg)` : "";
  }

  // After the fold: hold as N, quarter turn to Z, hold, turn back, repeat.
  private phase(t: number): number {
    const c = t - 4.2;
    return !this.turn || c < 0 ? -1 : c % 8.6;
  }
  private rotAt(t: number): number {
    const c = this.phase(t);
    if (c < 0) return 0;
    return c < 1 ? 90 * ease(c) : c < 3.6 ? 90 : c < 4.6 ? 90 * (1 - ease(c - 3.6)) : 0;
  }
  private turning(t: number): boolean {
    const c = this.phase(t);
    return c >= 0 && (c < 1 || (c >= 3.6 && c < 4.6));
  }

  private step = (now: number) => {
    const { st } = this;
    st.raf = 0;
    if (this.turn && (document.hidden || this.svg.closest(".off") || this.svg.getClientRects().length === 0)) {
      st.t0 += 500;
      st.tm = window.setTimeout(() => {
        st.tm = 0;
        this.step(performance.now());
      }, 500);
      return;
    }
    const t = ((now - st.t0) / 1000) * st.sp;
    st.olp = clamp(t / 0.8);
    st.ol = 1 - clamp((t - 2.5) / 0.5);
    st.ink = clamp((t - 0.55) / 0.45);
    st.k1 = back(clamp((t - 1) / 0.8));
    st.k2 = back(clamp((t - 1.7) / 0.8));
    st.rot = this.rotAt(t);
    this.render();
    if (t < 3.1 || this.turning(t)) {
      st.raf = requestAnimationFrame(this.step);
    } else if (this.turn && !this.reduced) {
      st.tm = window.setTimeout(() => {
        st.tm = 0;
        if (!st.raf) st.raf = requestAnimationFrame(this.step);
      }, 100);
    }
  };

  play(speed = 1) {
    if (this.reduced) return;
    const { st } = this;
    window.clearTimeout(st.tm);
    st.tm = 0;
    st.sp = speed;
    st.t0 = performance.now();
    if (!st.raf) st.raf = requestAnimationFrame(this.step);
  }

  /** 0 = folded, 1 = fully unfolded; driven by the scroll position. */
  scroll(v: number) {
    if (Math.abs(v - this.st.sc) > 0.004) {
      this.st.sc = v;
      if (!this.st.raf) this.render();
    }
  }

  /** Stop and rest in the finished mark. */
  rest() {
    const { st } = this;
    cancelAnimationFrame(st.raf);
    window.clearTimeout(st.tm);
    Object.assign(st, { olp: 1, ol: 0, ink: 1, k1: 1, k2: 1, sc: 0, rot: 0, raf: 0, tm: 0 });
    this.render();
  }
}

export function initMotion(): () => void {
  const ac = new AbortController();
  const on: AddEventListenerOptions = { signal: ac.signal, passive: true };
  const observers: IntersectionObserver[] = [];
  const timers: number[] = [];
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = mq.matches;
  const all = <T extends Element>(s: string) => Array.from(document.querySelectorAll<T>(s));

  // ---- Fold marks
  const folds = new Map<SVGSVGElement, FoldAnim>();
  all<SVGSVGElement>("svg[data-fold]").forEach((svg) => {
    const m = new FoldAnim(svg);
    m.reduced = reduced;
    folds.set(svg, m);
  });
  const brand = document.querySelector<HTMLElement>(".brand");
  const brandFold = brand ? folds.get(brand.querySelector("svg") as SVGSVGElement) : undefined;
  brandFold?.play();
  brand?.addEventListener("pointerenter", () => brandFold?.play(), on);

  // Other turning marks (the company seal): fold in and start the N-Z loop when first seen.
  const sealIo = new IntersectionObserver((en) => {
    for (const e of en) {
      if (!e.isIntersecting) continue;
      sealIo.unobserve(e.target);
      folds.get(e.target as SVGSVGElement)?.play();
    }
  });
  observers.push(sealIo);
  all<SVGSVGElement>(".seal svg[data-turn]").forEach((svg) => sealIo.observe(svg));

  const heroFig = document.getElementById("heroFig");
  const heroSvg = heroFig?.querySelector<SVGSVGElement>("svg[data-fold]") ?? null;
  const heroFold = heroSvg ? folds.get(heroSvg) : undefined;
  if (heroFig && heroSvg && heroFold) {
    const hx = heroSvg.querySelector(".chx");
    const hy = heroSvg.querySelector(".chy");
    let seen = false;
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting && !seen) {
        seen = true;
        heroFold.play();
      }
    });
    io.observe(heroFig);
    observers.push(io);
    heroFig.addEventListener(
      "pointermove",
      (e) => {
        const m = heroSvg.getScreenCTM();
        if (!m) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
        hx?.setAttribute("x1", String(p.x));
        hx?.setAttribute("x2", String(p.x));
        hy?.setAttribute("y1", String(p.y));
        hy?.setAttribute("y2", String(p.y));
        heroFig.classList.add("live");
      },
      on,
    );
    for (const n of ["pointerleave", "pointercancel"]) {
      heroFig.addEventListener(n, () => heroFig.classList.remove("live"), on);
    }
    heroFig.addEventListener("click", () => heroFold.play(), on);
  }

  // ---- Kinetic headings: split into words once
  all<HTMLElement>(".plot").forEach((h) => {
    if (h.dataset.split !== undefined) return;
    h.dataset.split = "";
    const words = (h.textContent ?? "").trim().split(/\s+/);
    h.textContent = "";
    words.forEach((w, i) => {
      const s = document.createElement("span");
      s.className = "w";
      s.style.setProperty("--i", String(i));
      s.textContent = w;
      h.appendChild(s);
      if (i < words.length - 1) h.appendChild(document.createTextNode(" "));
    });
  });

  // ---- A scan line in every sheet
  all<HTMLElement>(".sheet").forEach((s) => {
    if (s.querySelector(":scope > .scanbox")) return;
    const b = document.createElement("span");
    b.className = "scanbox";
    b.setAttribute("aria-hidden", "true");
    b.appendChild(document.createElement("i"));
    s.appendChild(b);
  });

  // ---- Reveals: frames and ink only
  const revealIO = new IntersectionObserver(
    (en) => {
      en.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.remove("pre");
          revealIO.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -14% 0px" },
  );
  observers.push(revealIO);
  const armReveals = () => {
    const els = all<HTMLElement>("[data-rv]");
    els.forEach((el) => {
      el.classList.remove("pre");
      revealIO.unobserve(el);
    });
    if (reduced) return;
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top > vh * 0.85) {
        el.classList.add("pre");
        revealIO.observe(el);
      }
    });
    const h1 = document.querySelector<HTMLElement>("h1.plot");
    if (h1) {
      h1.classList.add("pre");
      timers.push(window.setTimeout(() => h1.classList.remove("pre"), 350));
    }
  };
  armReveals();

  // ---- Pause ambient motion off screen
  const offIO = new IntersectionObserver(
    (en) => en.forEach((e) => e.target.classList.toggle("off", !e.isIntersecting)),
    { rootMargin: "80px 0px" },
  );
  observers.push(offIO);
  all(".sec-watch").forEach((s) => offIO.observe(s));

  // ---- Scroll scrub: reads first, then writes
  const scrubEls = all<HTMLElement>("[data-scrub]");
  const lastP = new WeakMap<HTMLElement, number>();
  const pxEls = all<HTMLElement>(".px");
  let ticking = false;
  const scrub = () => {
    ticking = false;
    const vh = window.innerHeight;
    const w: [HTMLElement, number][] = [];
    for (const el of scrubEls) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const p = reduced
        ? 1
        : el.dataset.scrub === "through"
          ? clamp((vh * 0.7 - r.top) / r.height)
          : clamp((vh * 0.94 - r.top) / (vh * 0.36));
      if (Math.abs(p - (lastP.get(el) ?? -1)) > 0.004) {
        lastP.set(el, p);
        w.push([el, p]);
      }
    }
    const pw: [HTMLElement, number][] = [];
    if (!reduced) {
      for (const el of pxEls) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -300 || r.top > vh + 300) continue;
        const inner = el.firstElementChild as HTMLElement | null;
        if (inner) pw.push([inner, (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.speed ?? "0")]);
      }
    }
    if (heroFig && heroFold) {
      const hr = heroFig.getBoundingClientRect();
      // Fold back only once the page is actually scrolled; at the top the mark is always whole.
      heroFold.scroll(reduced ? 0 : clamp((window.scrollY - 40) / (hr.height * 0.9)));
    }
    for (const [el, p] of w) el.style.setProperty("--p", p.toFixed(3));
    for (const [el, y] of pw) el.style.transform = `translate3d(0,${y.toFixed(1)}px,0) rotate(${(y * 0.08).toFixed(2)}deg)`;
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(scrub);
    }
  };
  window.addEventListener("scroll", onScroll, on);
  window.addEventListener("resize", onScroll, on);
  scrub();

  // ---- Tap state for the track rows
  all<HTMLElement>(".tracks article").forEach((a) => {
    a.addEventListener(
      "pointerdown",
      () => {
        a.classList.remove("hit");
        void a.offsetWidth;
        a.classList.add("hit");
        timers.push(window.setTimeout(() => a.classList.remove("hit"), 1400));
      },
      on,
    );
  });

  mq.addEventListener(
    "change",
    () => {
      reduced = mq.matches;
      folds.forEach((m) => {
        m.reduced = reduced;
        if (reduced) m.rest();
      });
      armReveals();
      scrub();
    },
    { signal: ac.signal },
  );

  return () => {
    ac.abort();
    observers.forEach((o) => o.disconnect());
    timers.forEach((t) => window.clearTimeout(t));
    folds.forEach((m) => m.rest());
  };
}
