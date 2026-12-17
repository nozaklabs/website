# Nozaklabs — nozaklabs.com

**Live at https://nozaklabs.com**

Company site for Nozaklabs LLC, the company behind lurniALP (https://lurnialp.com).
The home page is about Nozaklabs; lurniALP has its own page at `/lurnialp`. It invites
partners: schools, educators, software/automation/AI builds, and training.

Company facts live in `app/company.ts`. Only the legal name and the tax registration no.
are published; never add the Arabic legal name, the registered address, the commercial
register no. or managers' names (owner rulings, 2026-12-16 and 2026-12-17).

Design: Blueprint in Paper + Ink. Nozaklabs never uses lurniALP's colours; those appear
only on the product card and on `/lurnialp`.

<!-- TODO: Update the GitHub repo "About" field to point to https://nozaklabs.com (currently shows the Vercel preview URL). Edit it at https://github.com/nozaklabs/website → ⚙ → "About". -->

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Plain CSS in `app/globals.css`, design tokens as custom properties (Tailwind is still installed but no longer imported) |
| Fonts | Archivo (headings and body), IBM Plex Mono (annotations) via `next/font/google` |
| Analytics | Vercel Analytics |
| Contact form | Formspree (`/f/mlgvwzow`) |
| Deploy | Vercel — auto-deploys from `main` |

---

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # ESLint
```

---

## Project structure

```
app/
  layout.tsx        # Root layout: fonts, metadata, structured data, Nav, Footer, Motion, Analytics
  page.tsx          # Home: hero, How we work, Our products, Work with us, Company, Contact
  lurnialp/page.tsx # lurniALP product page (copy from lurnialp-web's marketing copy)
  company.ts        # Company and lurniALP facts used across the site
  robots.ts, sitemap.ts
  favicon.ico, icon.svg, apple-icon.png
  globals.css       # Design tokens (Paper + Ink) and all styles
  components/
    Nav.tsx, Footer.tsx
    Fold.tsx        # The Nozaklabs mark, rendered still on the server
    Motion.tsx      # Starts site-motion.ts after hydration and on route change ('use client')
    site-motion.ts       # All motion: fold animation, scroll-scrubbed line work, reveals
lib/
  fold.ts           # Geometry and SVG markup of the mark
public/
  og.png
  lurnialp/         # lurniALP logo, buddy art and night scene, copied from lurnialp-web/public
```

---

## Deployment

Vercel auto-deploys every push to `main`. No manual steps required.
Environment variables: none currently required.
