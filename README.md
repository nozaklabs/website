# Nozaklabs — nozaklabs.com

**Live at https://nozaklabs.com**

Company site for Nozaklabs LLC (Sheikh Zayed, Giza), the company behind lurniALP
(https://lurnialp.com). Presents lurniALP as its product and invites partners: schools,
educators, software/automation/AI builds, and training.

Company facts live in `app/company.ts`. Only the tax registration no. is published;
never add the commercial register no. (owner ruling, 2026-12-16).

<!-- TODO: Update the GitHub repo "About" field to point to https://nozaklabs.com (currently shows the Vercel preview URL). Edit it at https://github.com/nozaklabs/website → ⚙ → "About". -->

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 — `@import "tailwindcss"` + `@theme` block, no config file |
| Fonts | Space Grotesk (display), Inter (body), Geist Mono (mono) via `next/font/google` |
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
  layout.tsx        # Root layout — fonts, metadata, Nav, Analytics
  page.tsx          # Single-page site (Hero, lurniALP, Work with us, Work, Company, Contact, Footer)
  company.ts        # Company and lurniALP facts used across the site
  robots.ts, sitemap.ts
  og/route.tsx      # OG image generator (regenerate public/og.png via scripts/generate-og.mjs)
  globals.css       # Tailwind v4 theme tokens + base styles
  components/
    Nav.tsx         # Fixed nav with scroll-activated backdrop blur ('use client')
public/
  og.png
  lurnialp/         # lurniALP logo and buddy art, copied from lurnialp-web/public
```

---

## Deployment

Vercel auto-deploys every push to `main`. No manual steps required.
Environment variables: none currently required.
