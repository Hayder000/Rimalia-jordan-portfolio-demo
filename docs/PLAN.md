# Project Plan: Darb Jordan (درب الأردن) — Bilingual Jordan Travel Agency Demo

## 1. Goal and Client Persona

- **Goal:** Build a cinematic, static-exportable bilingual (Arabic & English) portfolio demo website for a fictional boutique Jordan travel agency, showcasing Jordan's five signature destinations (Petra, Wadi Rum, Dead Sea, Jerash, Aqaba), curated tour packages, a client-side JOD tour-price estimator, and a pre-filled WhatsApp inquiry flow.
- **Client Persona:** **Darb Jordan (درب الأردن)** — a fictional boutique inbound & domestic travel studio based on Rainbow Street in Jabal Amman, Amman (`+962 70 000 0000`, unassigned TRC prefix `070` reserved so no real subscriber is disturbed). They specialize in private and small-group desert, heritage, and Red Sea journeys led by licensed Ministry of Tourism guides and local Bedouin hosts.
- **Target Audience:**
  1. **International & regional travelers** planning a curated 2-to-7-day trip across Jordan who want transparent JOD estimates and rapid WhatsApp planning.
  2. **Prospective web development clients & portfolio reviewers** evaluating bilingual Arabic/English RTL engineering, static Astro performance, GSAP scroll craft, and accessibility.

---

## 2. Pages and User Flows

All content routes live cleanly under `/ar/...` and `/en/...` (`src/pages/[lang]/...`), with `/` (`src/pages/index.astro`) acting as a zero-backend static entry gateway to `/ar/` (with instant language links to `/ar/` and `/en/`).

### Pages

1. **Home (`/ar/`, `/en/`)**
   - Full-bleed `100svh` hero featuring Petra / Wadi Rum landscape, minimal editorial headline, and primary journey CTA.
   - Asymmetric showcase of the 5 core Jordan destinations (Petra, Wadi Rum, Dead Sea, Jerash, Aqaba) with region coordinates and drive time from Amman.
   - Curated Tour Packages highlight band with duration, key stops, and starting JOD prices.
   - Interactive **Tour Price Estimator** (React island) embedded on the page for immediate trip budgeting.
   - Local guide & agency ethos band + WhatsApp trip planning callout.
2. **Destinations Index (`/ar/destinations/`, `/en/destinations/`)**
   - Editorial overview of Jordan's five flagship regions, seasonal guide (spring/autumn/winter highlights), and visual entry cards linking to each destination detail page.
3. **Destination Detail (`/ar/destinations/[slug]/`, `/en/destinations/[slug]/`)**
   - Covers `petra`, `wadi-rum`, `dead-sea`, `jerash`, and `aqaba`.
   - Full-bleed region header, elevation/climate/travel-time facts, curated highlights, practical visitor tips, local gallery, and matching tour packages that visit that destination.
4. **Tour Packages Index (`/ar/packages/`, `/en/packages/`)**
   - Filterable/scannable catalog of curated Jordan itineraries (2 to 7 days) across desert, heritage, and coastal themes, paired with the interactive **Tour Price Estimator**.
5. **Package Detail (`/ar/packages/[slug]/`, `/en/packages/[slug]/`)**
   - Full itinerary breakdown (day-by-day route), included vs. excluded items, starting JOD price, pre-configured Tour Price Estimator anchored to the active package, and a one-click CTA passing the tour configuration to the Contact page or WhatsApp.
6. **About (`/ar/about/`, `/en/about/`)**
   - Darb Jordan's story, Jabal Amman headquarters, partnerships with Wadi Rum Bedouin camps and licensed guides, responsible travel principles, and believable fictional team bios.
7. **Contact (`/ar/contact/`, `/en/contact/`)**
   - **Pre-filled WhatsApp Inquiry Builder:** Reads query parameters (`?package=...&travelers=...&tier=...&style=...&addons=...&estimate=...`) passed from Package Detail or the Estimator, populates the chosen tour, group size, accommodation level, optional travel date, and traveler name, renders a live preview of the bilingual inquiry message, and opens `https://wa.me/962700000000?text=...` (with a Demo Mode confirmation banner & local copy option).
   - Jabal Amman studio address, working hours (Sun–Thu), fictional `+962 70 000 0000` phone/WhatsApp links, and clear Demo Mode notice.

### Primary User Flow

`Home` or `Destinations` -> `Destination Detail (e.g. Petra)` -> `Tour Packages` or `Package Detail` -> `Tour Price Estimator (adjust travelers, tier, private/group, add-ons)` -> `Contact (pre-filled tour & JOD estimate)` -> `Launch WhatsApp Inquiry (wa.me/962...)`

---

## 3. Features

### Must-Have

- **Astro i18n Routing (`ar` / `en`) & RTL Mirroring:** Full Arabic (`dir="rtl"`) and English (`dir="ltr"`) route parity, language switcher preserving the current page path (`ar` <-> `en`), logical CSS properties throughout, and RTL-aware directional icons.
- **Astro Content Collections:** Strictly typed Zod schemas for `destinations` (5 locations) and `packages` (4–5 multi-day Jordan itineraries) in both Arabic and English.
- **Client-Side Tour Price Estimator (React Island):** Hydrated via `client:visible` for zero LCP penalty; calculates live itemized JOD totals (`Intl.NumberFormat` with 3 decimal places and explicit `numberingSystem: 'latn'`), supports query-string presetting and optional `localStorage` draft memory, and exports the chosen itinerary straight to Contact / WhatsApp.
- **Pre-Filled WhatsApp Contact Flow:** Dynamic message composer syncing tour choice, traveler count, tier, and JOD estimate into a ready-to-send `wa.me` link.
- **Restrained GSAP Scroll Motion:** Subtle hero depth parallax and progressive-enhanced scroll reveals inside `gsap.matchMedia()` checking `(prefers-reduced-motion: no-preference)`, ensuring first-paint content is always immediately visible (no hidden-opacity blocking on LCP).
- **Visible Demo-Mode Notice:** Subtle, clear notice across the header/footer, estimator, and contact inquiry confirming fictional agency data, sample JOD pricing, and non-transactional booking simulation.
- **Locally Stored Licensed Photography:** Optimized via `astro:assets` (`<Image />` / `<Picture />`) into WebP/AVIF with full attributions in `README.md`.
- **Playwright Smoke Test & Quality Gates:** Covers bilingual toggle, navigation, estimator calculation, and pre-filled WhatsApp inquiry link, plus Lighthouse >= 90 (Perf, SEO, Best Practices) and >= 95 (Accessibility).

### Nice-to-Have

- **Local Package Filtering on Packages Index:** Lightweight zero-dependency progressive filter by duration/region focus (`All`, `Desert & South`, `Heritage & Sea`, `Short Escapes`).
- **Copy Inquiry Summary Button:** One-click clipboard copy alongside the WhatsApp deep link on `/contact` for desktop visitors without WhatsApp Desktop installed.
- **Structured Data (`JSON-LD`):** `TravelAgency`, `TouristDestination`, `TouristTrip`, and `BreadcrumbList` schemas per route for strong SEO eligibility.

---

## 4. Design Direction

Designed specifically for cinematic Jordan desert travel, deliberately avoiding generic warm-cream (`#F4F1EA`) + terracotta (`#D97757`) café/editorial templates, ALL-CAPS eyebrow clutter, middle-dot meta chrome, or `→` arrow glyphs in buttons.

- **Mood:** Sun-baked sandstone canyon meets twilight desert stillness — sweeping full-bleed landscape frames anchored by deep iron-basalt dark bands and sunlit ochre sand bands, giving photographs room to breathe.
- **Palette (5 core named tokens + semantic support):**
  - `Canyon Obsidian` (`#1A1310`) — primary dark editorial ground, hero gradient base, and deep ink on sand surfaces (warm basalt-espresso, avoiding generic `#0B0B0B`/`#111`).
  - `Sun-Drenched Dune` (`#F5E6D3`) — warm sandstone surface for itinerary bands, estimator shell, and high-legibility reading sections.
  - `Wadi Sandstone` (`#E8CDB0`) — secondary tactile sand surface for estimator option cards, tables, and subtle section separation.
  - `Petra Ochre` (`#9E3F1C`) — deep iron-oxide sandstone CTA fill (verified > 6:1 contrast against Desert Chalk `#FFF9F2`).
  - `Nabataean Gold` (`#DDA14E`) — horizon highlight for active states, focus rings, and accents on Canyon Obsidian surfaces (> 8:1 contrast).
  - `Desert Chalk` (`#FFF9F2`) — crisp warm off-white ink on dark bands and primary button text.
  - `Dead Sea Teal` (`#1F5E5B`) — restrained semantic accent for included highlights and demo-mode status tags.
- **Typography (1 Latin display + 1 Arabic display/UI pair + matched Latin body):**
  - **English Display:** `Fraunces` (`@fontsource-variable/fraunces`) — sculptural, organic curves tuned for large full-bleed titles in sentence case (no split-color or italic single-word headline gimmicks).
  - **Arabic Pair:** `El Messiri` (`@fontsource/el-messiri`) for Arabic display titles + `IBM Plex Sans Arabic` (`@fontsource/ibm-plex-sans-arabic`) for crisp Arabic body copy, RTL navigation, and estimator controls (paired with `@fontsource/ibm-plex-sans` for Latin body/UI alignment and tabular `JOD` figures).
  - Arabic locale applies taller `line-height` (`1.8` body / `1.35` headings) and disables `letter-spacing` and text transforms.
- **Motion:**
  - Restrained GSAP (`gsap` + `ScrollTrigger`): GPU-composited `transform`/`opacity` only (zero blur animations, zero scroll pinning lag on mobile), with hero parallax restricted to desktop fine-pointer devices (`(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)`) and fast one-shot section reveals everywhere else under `(prefers-reduced-motion: no-preference)`. Interactive estimator transitions respond immediately without decorative bounce.

---

## 5. Tech Stack

- **Astro 5 (`output: 'static'`):** Zero-JS-by-default HTML output for instant static hosting and 90+ Lighthouse Performance while supporting islands where needed.
- **TypeScript (strict mode):** Enforces strict type safety across Content Collections, i18n dictionaries, and estimator pricing logic (`no any`).
- **Tailwind CSS v4 (`@tailwindcss/vite`):** CSS-first `@theme` design tokens and native logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) for crisp RTL/LTR parity.
- **Astro Content Collections + Zod:** Type-safe local Markdown/YAML content for the 5 Jordan destinations and multi-day tour packages in both `ar` and `en`.
- **Astro Built-In i18n Routing:** Clean `/ar/` and `/en/` static route generation with native locale URL helpers and `hreflang` alternates.
- **React 19 (`@astrojs/react`):** Minimal client island solely for the interactive Tour Price Estimator (`client:visible`), keeping all editorial pages static HTML.
- **GSAP (`gsap` + `ScrollTrigger`):** Dedicated, controlled scroll choreography wrapped in `gsap.matchMedia()` for reduced-motion compliance.
- **ESLint + Prettier + Playwright:** Automated code quality, Astro/JSX accessibility linting, and end-to-end smoke verification against the static build.

---

## 6. Hosting and Data Plan

- **$0 Static Hosting:** Built with `output: 'static'` into `dist/` (note: Astro's default static output directory is `dist/`, optionally verified locally with `pnpm preview`). Deployable at $0 on **Cloudflare Pages** (recommended, with `public/_headers` for security/caching headers) or **Netlify**. No Vercel Hobby target, no server runtime, no SSR middleware, no database.
- **Mock Data Architecture:**
  - Destinations and tour packages live in typed Astro Content Collections (`src/content/destinations/` and `src/content/packages/`).
  - Estimator rates, tier multipliers, and add-on prices live in a typed TypeScript data layer (`src/features/estimator/pricing.ts`) decoupled from UI components so a future API could replace it cleanly.
  - Optional estimator draft state uses browser `localStorage` only; no form submits to a backend or stores personal data.

---

## 7. Data Model

### Destination Schema (`destinations`)

- `slug`: `'petra' | 'wadi-rum' | 'dead-sea' | 'jerash' | 'aqaba'`
- `locale`: `'ar' | 'en'`
- `title`, `subtitle`, `summary`
- `region`, `coordinates` (e.g., `30.3285° N, 35.4444° E`), `driveFromAmman` (e.g., `"3 hrs"` / `"٣ ساعات"`)
- `bestSeason`, `elevation`
- `heroImage` (Astro `image()` asset), `heroAlt`
- `gallery`: array of `{ image, alt, caption }`
- `highlights`: array of `{ title, detail }`
- `practicalTip`: string
- `order`: number

### Tour Package Schema (`packages`)

- `slug`: string (e.g., `southern-trilogy`, `classic-jordan`, `northern-heritage-sea`, `wadi-rum-stargazing`)
- `locale`: `'ar' | 'en'`
- `title`, `subtitle`, `summary`
- `theme`: `'desert' | 'heritage' | 'coastal' | 'signature'`
- `days`: number, `nights`: number
- `startingPriceJod`: number (base per-person JOD rate)
- `destinations`: array of destination slugs (`'petra' | 'wadi-rum' | ...`)
- `heroImage` (`image()`), `heroAlt`
- `itinerary`: array of `{ day: number, title: string, description: string, overnight: string }`
- `included`: string[], `excluded`: string[]
- `featured`: boolean

### Estimator Pricing Model (`src/features/estimator/pricing.ts`)

- Package base JOD/person rates synced with Content Collection package defaults.
- Traveler count (`1` to `12`) with realistic group tier adjustments.
- Accommodation tier (`heritage` 1.0×, `boutique` 1.35×, `luxury` 1.85×).
- Guide style (`shared` 1.0×, `private` + flat daily JOD vehicle/guide supplement split across group).
- Optional add-ons (per-person or per-booking fixed JOD values: Airport Transfer, Petra by Night, Wadi Rum Balloon/4×4 Extension, Aqaba Boat Snorkel).

---

## 8. Folder Structure

```text
Project2/
├── .env.example
├── .gitignore
├── .prettierrc.mjs
├── eslint.config.mjs
├── astro.config.mjs
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── README.md
├── docs/
│   └── PLAN.md
├── public/
│   ├── _headers
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/
│   │   └── images/           # Local licensed/credited Jordan photographs
│   ├── components/
│   │   ├── ui/               # Button, DemoBanner, LanguageSwitcher, SectionHeader
│   │   ├── layout/           # Header, Footer, SkipLink, Breadcrumbs
│   │   ├── home/             # Hero, DestinationChapters, PackageHighlights, EthosBand
│   │   └── shared/           # DestinationCard, PackageCard, GalleryStrip
│   ├── content/
│   │   ├── destinations/     # ar/*.md & en/*.md (5 destinations × 2 locales)
│   │   └── packages/         # ar/*.md & en/*.md (4–5 packages × 2 locales)
│   ├── content.config.ts
│   ├── features/
│   │   ├── estimator/        # pricing.ts, TourPriceEstimator.tsx, formatters.ts
│   │   └── contact/          # whatsapp.ts, WhatsAppInquiryBuilder.tsx (or lightweight form script)
│   ├── i18n/
│   │   ├── ui.ts             # Identical ar & en UI dictionaries
│   │   └── utils.ts          # Locale path translation, direction, JOD formatting
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro       # Static gateway -> /ar/
│   │   └── [lang]/
│   │       ├── index.astro
│   │       ├── about.astro
│   │       ├── contact.astro
│   │       ├── destinations/
│   │       │   ├── index.astro
│   │       │   └── [slug].astro
│   │       └── packages/
│   │           ├── index.astro
│   │           └── [slug].astro
│   ├── scripts/
│   │   └── scroll-motion.ts  # GSAP + ScrollTrigger with prefers-reduced-motion guard
│   └── styles/
│       └── global.css        # Tailwind v4 @theme tokens, font pairings, RTL rules
└── tests/
    └── smoke.spec.ts         # Playwright E2E smoke test against built dist/
```

---

## 9. Localization Plan (Arabic & English, RTL)

- **Routes:** `ar` (default, `/ar/...`) and `en` (`/en/...`), generated via Astro `i18n` with `prefixDefaultLocale: true` and matching `[lang]` dynamic routes. Language switcher computes the equivalent URL in the target language so users stay on the exact destination or package they were viewing.
- **HTML Attributes & SEO:** `<html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>`, plus per-page `<link rel="alternate" hreflang="ar" ...>`, `<link rel="alternate" hreflang="en" ...>`, and `hreflang="x-default"` pointing to `/ar/...`.
- **RTL Layout Discipline:** Exclusively CSS logical properties and Tailwind logical classes (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`). Directional icons mirror cleanly in RTL (`rtl:rotate-180`); photographs, logos, and maps never mirror.
- **Mixed-Direction Data:** Coordinates, `+962 70 000 0000` phone numbers, email addresses, and WhatsApp handles inside Arabic paragraphs are wrapped in `<bdi dir="ltr">` so bidirectional text never scrambles digits.
- **Currency & Numbers:** All JOD amounts formatted via `Intl.NumberFormat(locale === 'ar' ? 'ar-JO' : 'en-JO', { style: 'currency', currency: 'JOD', minimumFractionDigits: 3, maximumFractionDigits: 3, numberingSystem: 'latn' })` (consistent Latin numerals across browsers unless toggled).
- **Copy Quality:** Natural Modern Standard Arabic tailored for travel hospitality (not literal machine translation), explicitly annotated in `README.md` as `"Arabic copy: needs native review"`.

---

## 10. Architecture & Quality Standards

- **Bilingual RTL & Jordan Conventions:** Strict `/ar` and `/en` route parity, logical CSS properties, 3-decimal `JOD` formatting (`Intl.NumberFormat`), `+962` WhatsApp formatting, and authentic Jordan content.
- **Accessibility (WCAG 2.2 AA):** Contrast-checked desert palette, keyboard-accessible React estimator controls, skip links, semantic landmarks, and `prefers-reduced-motion` support (Lighthouse >= 95).
- **SEO & Structured Data:** Per-route metadata, canonicals, `hreflang`, XML sitemap, `robots.txt`, and Schema.org travel JSON-LD (Lighthouse >= 90).
- **Performance & Core Web Vitals:** Zero-JS static HTML routes, inline critical CSS, Sharp responsive WebP image generation, self-hosted `@fontsource` fonts, `client:visible` React hydration, and desktop-only lazy GSAP motion (Lighthouse >= 90).
- **Engineering Hygiene & Testing:** Strict TypeScript (`no any`), ESLint + Prettier checks, `.env.example`, Cloudflare Pages `_headers`, and Playwright end-to-end smoke verification against `dist/`.

---

## 11. Milestones

### [x] Milestone 1: Project Scaffold, Tooling & Desert Design Tokens

- **Scope:** Initialize a standalone git repository inside `Project2`; scaffold Astro 5 (`output: 'static'`), TypeScript strict config, Tailwind v4, React, Sitemap, GSAP, `@fontsource` fonts, ESLint, Prettier, `.env.example`, and `public/_headers`; define warm desert `@theme` CSS tokens and RTL typography rules in `src/styles/global.css`.
- **Acceptance Criteria:**
  - `Project2` builds cleanly as an independent static Astro site with zero errors.
  - ESLint, Prettier, and `astro check` (`tsc`) run cleanly via `pnpm lint` and `pnpm typecheck`.
  - Desert palette tokens and `Fraunces` / `El Messiri` / `IBM Plex Sans (Arabic)` fonts compile cleanly without missing imports.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### [x] Milestone 2: Bilingual Content Collections, i18n Dictionary & Licensed Media

- **Scope:** Implement `src/i18n/ui.ts` (identical keys for `ar` & `en`) and `src/i18n/utils.ts`; define Zod schemas in `src/content.config.ts`; source and store reusable licensed photography locally in `src/assets/images/` (Petra, Wadi Rum, Dead Sea, Jerash, Aqaba, plus agency/package imagery) recording full credits for `README.md`; author all 5 destinations and 4–5 tour packages in Arabic and English.
- **Acceptance Criteria:**
  - Every `ar` key in `src/i18n/ui.ts` matches `en` strictly at the type level.
  - All 5 destinations (`petra`, `wadi-rum`, `dead-sea`, `jerash`, `aqaba`) and all tour packages pass Astro content schema validation in both locales.
  - Zero external hotlinked image URLs exist anywhere in the codebase.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### [x] Milestone 3: Base Layout, GSAP Scroll Motion, Home, Destinations & About Pages

- **Scope:** Build `BaseLayout.astro` (skip link, SEO meta, `hreflang`, JSON-LD, responsive header with language switcher, demo-mode notice, and footer), `src/scripts/scroll-motion.ts` (GSAP ScrollTrigger respecting `prefers-reduced-motion`), `/` gateway page, and localized pages for Home, Destinations index, Destination detail (`/destinations/[slug]`), and About.
- **Acceptance Criteria:**
  - All routes render statically in `dist/ar/...` and `dist/en/...` with proper `lang` and `dir`.
  - Hero renders immediately on first paint (no JS opacity hide) and GSAP scroll motion gracefully degrades when reduced motion is enabled.
  - Language switcher preserves the exact current route across `ar` and `en`.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### [x] Milestone 4: Tour Packages, Interactive Price Estimator Island & WhatsApp Contact Flow

- **Scope:** Build Tour Packages index (`/packages/`) and Package Detail (`/packages/[slug]/`); build `src/features/estimator/pricing.ts` and `TourPriceEstimator.tsx` React island (`client:visible`); build Contact page (`/contact/`) with URL-param pre-filled WhatsApp inquiry builder (`wa.me/962700000000?text=...`) and Demo Mode confirmation UI.
- **Acceptance Criteria:**
  - Selecting a package, traveler count, accommodation tier, guide style, or add-ons recalculates JOD totals immediately using `Intl.NumberFormat`.
  - Clicking "Inquire about this tour" from Package Detail or Estimator routes to `/[lang]/contact?...` with the tour and estimate pre-filled into the inquiry builder and WhatsApp URL.
  - All interactive controls meet WCAG 2.2 AA keyboard navigation and >= 44px tap targets.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### [x] Milestone 5: Playwright Smoke Test, Quality Audit (Lighthouse 90+) & README

- **Scope:** Add `playwright.config.ts` and `tests/smoke.spec.ts` covering bilingual switching, destination/package navigation, estimator JOD calculation, and pre-filled WhatsApp inquiry flow on the served `dist/` build; generate `public/robots.txt`; run Lighthouse / accessibility / SEO audit across `ar` and `en` routes and resolve all high-severity issues; capture desktop & mobile screenshots and write `README.md` with full image credits.
- **Acceptance Criteria:**
  - `pnpm test:e2e` passes cleanly against `astro preview` serving `dist/`.
  - Lighthouse scores hit >= 90 on Performance, SEO, and Best Practices, and >= 95 on Accessibility on sampled `ar` and `en` routes.
  - `README.md` includes pitch, screenshots, live link placeholder, features, stack, run instructions, image license credits, and native Arabic review notice.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build && pnpm test:e2e`

---

## 12. Risks and Out-of-Scope Items

- **Risks & Mitigations:**
  - _Independent Git Repo inside Workspace:_ The parent directory (`Portfolio/`) is already a git repo; initializing a separate `.git` inside `Project2/` keeps commits isolated to this project so it can be pushed directly to a brand-new GitHub repo at the end without affecting sibling folders.
  - _GSAP + LCP / CLS:_ Using GSAP `from({ opacity: 0 })` above the fold can degrade LCP or leave content hidden if scripts lag. Mitigation: hero content renders visible immediately via static HTML/CSS; GSAP animates only subtle `transform` parallax / below-fold reveals wrapped in `gsap.matchMedia()`.
  - _Image Licensing & Weight:_ Unoptimized high-res photos degrade Lighthouse Performance. Mitigation: use verified Wikimedia Commons / Unsplash open-licensed images stored locally in `src/assets/images/` and processed through Astro's built-in Sharp `<Image />` pipeline into responsive WebP/AVIF.
  - _Arabic Display Font Size:_ Arabic scripts with tall ascenders/descenders can clip or feel cramped if styled with Latin line-heights. Mitigation: dedicated `[dir="rtl"]` typographic line-height tokens and live Playwright + screenshot visual checks in `ar`.
- **Out of Scope:**
  - Real payment gateway integration, user accounts, live availability calendars, or server-side booking persistence (all inquiries route via pre-filled `wa.me` links and Demo Mode client-side feedback).
  - External CMS or database backends.
  - Live booking reservations or server-side form storage.
