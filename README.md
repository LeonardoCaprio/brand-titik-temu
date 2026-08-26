# .TEMU Coffee & Roastery — Website Revamp

Next.js 16 revamp proposal for titiktemu.cafe. Built as a pitch demo to replace the existing Squarespace site.

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # prettier + oxlint + tsc
npm run build    # production build
```

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + React 19 + TypeScript
- **Tailwind CSS v4** (@theme inline, no JS config)
- **next-intl** — i18n (ID default + EN)
- **framer-motion** — animation (reduced-motion aware)
- **@phosphor-icons/react** — icons
- **HeroUI v3** — UI component library (React Aria, WCAG)
- **oxlint + Prettier** — linting & formatting

## Project Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx              # fonts, header, footer, JSON-LD
│   │   ├── page.tsx                # Homepage
│   │   ├── locations/page.tsx      # 10 outlet index
│   │   ├── locations/[slug]/page.tsx  # Outlet detail (×10)
│   │   ├── roastery/page.tsx       # Roastery + Angeline + wholesale
│   │   └── menu/page.tsx           # Menu (SCBD, 178 item)
│   ├── sitemap.ts                  # 31 routes × alternates
│   ├── robots.ts
│   └── globals.css                 # espresso palette + HeroUI
├── lib/content/
│   ├── types.ts                    # CafeSite schema
│   └── getPageData.ts              # gateway (CMS swap point)
├── content/
│   ├── id/ (10 files)              # Indonesian content
│   └── en/ (10 files)              # English content
├── components/ (15 files)          # All UI components
└── i18n/                           # next-intl routing
```

## How to Edit Content

All text lives in `src/content/{locale}/*.ts` — not in components.

| To change...                    | Edit this file                  |
| ------------------------------- | ------------------------------- |
| Brand name, nav, footer, SEO    | `content/{locale}/site.ts`      |
| Homepage hero, stats, CTA       | `content/{locale}/home.ts`      |
| Outlet list (locations index)   | `content/{locale}/locations.ts` |
| Individual outlet detail        | `content/{locale}/outlets.ts`   |
| Roastery story, Angeline, beans | `content/{locale}/roastery.ts`  |
| Menu items, prices, categories  | `content/{locale}/menu.ts`      |
| UI labels (nav, buttons)        | `messages/{locale}.json`        |

## Image Replacement TODO

All images are **Unsplash stock photos** (free commercial license) used as placeholders. Replace with authorized .TEMU photos before going live.

| Placement                  | Current                   | Replace with                       |
| -------------------------- | ------------------------- | ---------------------------------- |
| Homepage hero              | Unsplash barista          | .TEMU outlet photo                 |
| Outlet cards (×10)         | Unsplash interiors        | .TEMU outlet photos                |
| Outlet detail heroes (×10) | Unsplash interiors        | .TEMU outlet photos                |
| Outlet galleries (×30)     | Unsplash details          | .TEMU gallery photos               |
| Roastery hero              | Unsplash roasting machine | .TEMU roastery photo               |
| Angeline portrait          | Unsplash barista          | Angeline's photo                   |
| Menu thumbnails            | Balesin S3 product photos | Keep (authorized from Balesin API) |

## Design System

### Colors (espresso palette)

| Token      | Hex     | Usage                          |
| ---------- | ------- | ------------------------------ |
| `espresso` | #2C1E16 | Dark sections, hero bg, footer |
| `coffee`   | #6B4423 | Accent — CTA, highlight, focus |
| `cream`    | #F5F0E8 | Light contrast on dark         |
| `paper`    | #FAFAF8 | Page background                |
| `greige`   | #A8A6A1 | Dividers, secondary text       |
| `muted`    | #8B8278 | Body text on light             |
| `line`     | #E5E0D8 | Borders                        |

### Fonts

- **Display**: Cormorant Garamond (serif, editorial — preserves brand heritage)
- **Body**: Plus Jakarta Sans (sans, modern readability)

### Motion

- MOTION_INTENSITY: 5 (subtle, "quiet luxury")
- Word-reveal hero headlines, scroll-reveal sections, scroll progress bar
- All animated components check `useReducedMotion()` and degrade to static
- `<MotionConfig reducedMotion="user">` at root

## SEO

- SSG (static generation) for all 31 pages
- JSON-LD: `CafeOrCoffeeShop` (homepage) + `CafeOrCoffeeShop` per outlet (address, hours, telephone, hasMap)
- `generateMetadata` per page (canonical, alternates, OG)
- `sitemap.xml` with hreflang alternates
- `robots.txt`
- `lang` attribute per locale

## Quality Bar

| Bar                                       | Status                  |
| ----------------------------------------- | ----------------------- |
| `npm run check` (Prettier + oxlint + tsc) | ✅ 0 errors             |
| `npm run build`                           | ✅ 31 SSG pages         |
| i18n (ID + EN)                            | ✅ All routes bilingual |
| Reduced motion                            | ✅ All animations gated |
| WCAG (via HeroUI React Aria)              | ✅ Built-in             |

## Deploy

1. Push to GitHub
2. Import to Vercel
3. Set environment: none required (static)
4. Custom domain: titiktemu.cafe (DNS at Cloudflare)

## Sanity-Ready Architecture

`getPageData.ts` is the CMS swap point. To integrate Sanity CMS later:

1. Install `@sanity/client` + `next-sanity`
2. Replace the `import(`@/content/${locale}/...`)` calls in `getPageData.ts` with Sanity GROQ queries
3. Components don't change — they receive typed props

## Legal Notes

- All text is original (rewritten from brand voice, not copied from Squarespace)
- All photos are Unsplash stock (free commercial) or Balesin API product images
- Logo recreated as CSS text wordmark ".TEMU" (not using their PNG)
- Menu data sourced from Balesin public QR ordering API (public information)
- This is a proposal/pitch demo, not an impersonation
