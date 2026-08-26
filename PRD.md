# PRD — .TEMU Coffee & Roastery Website Revamp

## Problem

The current titiktemu.cafe (Squarespace) has critical issues:

1. **Our Story page is Lorem Ipsum** — pure placeholder
2. **Menu shows USD pricing + generic Western items** — contradicts Indonesian positioning
3. **Locations page lists 0 Jakarta outlets** — despite 7 existing
4. **FAQs page is a WhatsApp directory** — not actual Q&A
5. **No i18n** — `lang="en-US"` for an Indonesian business
6. **No structured data** — missing `CafeOrCoffeeShop` schema for local SEO
7. **Duplicate/demo pages indexed** — `/home-1`, `/faqs-1`, `/blog-1-copy-1-1-1`
8. **Heavy Squarespace JS bundle** — Lighthouse Performance ~40-60

## Solution

A Next.js 16 static site with:

- Bilingual content (ID default + EN)
- 10 outlet detail pages with JSON-LD `CafeOrCoffeeShop` schema
- Real menu data (178 items from Balesin API, IDR pricing)
- Editorial design matching brand identity (espresso palette, serif display)
- SSG for Lighthouse Performance 90+

## Design Rationale

### Palette: Earthy Editorial

Based on brand identity analysis (Squarespace CSS) + Instagram feed:

- **Squarespace**: monochrome warm-gray (greige #A8A6A1, charcoal #38383B, off-white)
- **Instagram**: espresso-dominant, cream contrast, pop of color (pandan/plum)
- **Decision**: espresso (#2C1E16) as dominant dark, coffee brown (#6B4423) as accent, cream (#F5F0E8) as light contrast

This avoids the AI-default "warm beige + brass" cafe palette banned by design-taste-frontend, because:

1. User explicitly named brand colors from Instagram
2. Espresso as dominant background (not beige) is distinctive
3. Pop of color (pandan/plum) breaks monotony
4. Serif typography (Cormorant) preserves brand's editorial heritage

### Typography: Serif Display + Sans Body

Brand's Squarespace uses Adobe Caslon Pro + Minion Pro (classical serifs).

- **Display**: Cormorant Garamond (Google Fonts, Caslon-style serif, free)
- **Body**: Plus Jakarta Sans (clean sans, modern readability)
- Both loaded via next/font (self-hosted, no external request)

### Motion: Quiet Luxury (intensity 5)

- Word-reveal hero headlines (editorial, draws attention to manifesto)
- Scroll-reveal sections (hierarchy — content appears as read)
- Scroll progress bar (wayfinding)
- Subtle parallax on hero images
- All gated by `useReducedMotion()` + `<MotionConfig reducedMotion="user">`

### Conversion Funnel

```
Homepage → Hero CTA → /locations → Outlet card → WA reservation
Homepage → Roastery highlight → /roastery → Wholesale CTA → WA B2B
/locations → Outlet detail → Info bar → WA / Maps
/menu → Order CTA → Select outlet → WA pre-filled
```

Every page has 1 primary CTA + 1 secondary. No dead-end pages.

## Scope

| Route                        | Count                     | Content                                                |
| ---------------------------- | ------------------------- | ------------------------------------------------------ |
| `/[locale]`                  | 2                         | Homepage (hero, stats, outlet showcase, roastery, CTA) |
| `/[locale]/locations`        | 2                         | 10 outlet cards grouped by city                        |
| `/[locale]/locations/[slug]` | 20                        | 10 outlet detail × 2 locale                            |
| `/[locale]/roastery`         | 2                         | Story + Angeline + beans + wholesale                   |
| `/[locale]/menu`             | 2                         | 178 items, 19 categories, 4 super-groups               |
| **Total**                    | **28** + sitemap + robots |                                                        |

## Tech Stack

- Next.js 16 (App Router, Turbopack, proxy.ts middleware)
- React 19 + TypeScript
- Tailwind CSS v4 (@theme inline, no JS config)
- next-intl (ID default + EN, [locale] routing)
- framer-motion (reduced-motion aware)
- @phosphor-icons/react (one icon family)
- HeroUI v3 (React Aria, WCAG, Tailwind v4)
- oxlint + Prettier (replaces ESLint)

## Content Layer

All text lives in `src/content/{locale}/*.ts` — typed against `CafeSite` schema.
Components receive typed props, never touch content files directly.
`getPageData.ts` is the single gateway — swap point for Sanity CMS.

## Menu Data Source

Balesin QR Order API (`be.pos-customer.balesin.id`):

- Outlet ID 45 = .TEMU SCBD
- 178 items across 19 categories (GOFOOD + FOC excluded)
- 4 super-groups: Coffee, Non-Coffee, Food, Add-ons
- Prices in IDR (inclusive of tax)
- Product images from Balesin S3 CDN

## Future Phases (not in scope)

- **Blog**: Sanity CMS integration (architecture ready)
- **Events**: page structure (stub-ready)
- **Career**: page structure (stub-ready)
- **E-commerce**: skip
- **Multi-outlet menu**: ANWA menu (Google Drive PDF, needs manual extraction)
