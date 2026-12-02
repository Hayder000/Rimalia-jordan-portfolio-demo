# Darb Jordan (درب الأردن)

**A static-first, bilingual (Arabic RTL / English LTR) travel agency showcase across Jordan's signature landscapes—featuring Astro Content Collections, a live JOD tour-price estimator island, and pre-filled WhatsApp trip inquiries.**

> **Live Demo:** https://darb-jordan.pages.dev  
> **Demo Mode Notice:** Darb Jordan is a fictional portfolio agency. All tour pricing in Jordanian Dinars (`JOD`), itineraries, and contact channels (including the reserved unassigned `+962 70 000 0000` number) are non-transactional demonstration samples.

---

## Screenshots

| English Home (Desktop)                                  | Arabic RTL Home (Desktop)                              |
| ------------------------------------------------------- | ------------------------------------------------------ |
| ![English Home](./docs/screenshots/home-en-desktop.png) | ![Arabic Home](./docs/screenshots/home-ar-desktop.png) |

| Petra Destination Detail (Desktop)                       | Tour Price Estimator (Mobile)                                   |
| -------------------------------------------------------- | --------------------------------------------------------------- |
| ![Petra Detail](./docs/screenshots/petra-en-desktop.png) | ![Mobile Estimator](./docs/screenshots/estimator-en-mobile.png) |

| Pre-filled Arabic WhatsApp Inquiry (Desktop)                 |
| ------------------------------------------------------------ |
| ![Arabic Contact](./docs/screenshots/contact-ar-desktop.png) |

---

## Features

- **Full Bilingual Routing & RTL Parity (`/ar/` & `/en/`):** Native Astro i18n routing with automatic `<html lang dir>`, route-preserving language switching, logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`), RTL-mirrored directional icons, and `<bdi dir="ltr">` wrapping for coordinates, phone digits, and JOD currency amounts.
- **Typed Content Collections:** Zod-validated Markdown collections covering five Jordanian destinations (**Petra**, **Wadi Rum**, **Dead Sea**, **Jerash**, **Aqaba**) and four curated multi-day tour packages (**Grand Jordan Circuit**, **Rose Rock & Red Sea Trilogy**, **Petra Dawn & Wadi Rum Escape**, **Jerash Stones & Dead Sea Drift**) in both languages.
- **Client-Side Tour Price Estimator (React Island):** Hydrated via `client:visible` so initial page paint stays lightweight. Supports package selection, traveler count (`1–12`), accommodation tier (`Heritage & Bedouin Camp`, `Boutique 4-Star`, `Luxury Desert Lodge`), guide style (`Small Group` vs. `Private 4x4`), optional experiences, `Intl.NumberFormat` 3-decimal `JOD` formatting, and optional `localStorage` draft persistence.
- **Pre-Filled WhatsApp Inquiry Flow:** Passing from any package detail page or the estimator carries the chosen tour, travelers, tier, add-ons, and JOD estimate via query parameters straight into the Contact page's WhatsApp message builder and `wa.me` link.
- **Restrained Performance-First Motion:** GSAP + ScrollTrigger desktop parallax and subtle horizon reveals load lazily on desktop fine-pointer devices only (`gsap.matchMedia()` + `prefers-reduced-motion: no-preference`), leaving mobile initial paint completely free of scroll-scrub overhead.
- **SEO & Accessibility Ready:** Inline critical CSS, responsive Sharp WebP image generation (`<Image />`), self-hosted `@fontsource` fonts (`Fraunces Variable`, `El Messiri`, `IBM Plex Sans`, `IBM Plex Sans Arabic`), per-page canonical + `hreflang` tags, `sitemap-index.xml`, `robots.txt`, and `TravelAgency` / `TouristDestination` / `TouristTrip` JSON-LD.

---

## Tech Stack

- **Framework:** Astro 7 (`output: 'static'`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Interactive Island:** React 19 (`@astrojs/react`, `client:visible` / `client:load`)
- **Animation:** GSAP + ScrollTrigger (desktop fine-pointer progressive enhancement)
- **Quality & Testing:** ESLint, Prettier, `astro check`, Playwright, Lighthouse CLI

---

## Running Locally

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run ESLint, Prettier, TypeScript, and Astro checks
pnpm lint
pnpm typecheck

# Build static site into dist/
pnpm build

# Preview built static output
pnpm preview

# Run Playwright end-to-end smoke tests against dist/
pnpm test:e2e
```

---

## Localization Note

- **Arabic copy:** Needs native review before any production agency launch. All copy was written specifically for Jordanian travel hospitality and paired with explicit `numberingSystem: 'latn'` `JOD` formatting (`Intl.NumberFormat`).

---

## Image Credits

All photographs are stored locally inside `src/assets/images/`, optimized at build time into responsive WebP variants via Astro's Sharp pipeline (never hotlinked), and sourced from Wikimedia Commons under permissive Creative Commons licenses:

| Local File                              | Subject                            | Author                     | License      | Source                                                                                                                                                                                                     |
| --------------------------------------- | ---------------------------------- | -------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/assets/images/petra-hero.jpg`      | Al-Khazneh (The Treasury), Petra   | Vyacheslav Argenberg       | CC BY 4.0    | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Al-Khazneh_2,_Petra,_Jordan.jpg)                                                                                                               |
| `src/assets/images/petra-siq.jpg`       | Approach to Al-Siq, Petra          | Bernard Gagnon             | CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Near_Al-Siq,_Petra.jpg)                                                                                                                        |
| `src/assets/images/little-petra.jpg`    | Little Petra (Siq al-Barid)        | Carole Raddato             | CC BY-SA 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Little_Petra,_Jordan_-_49785120496.jpg)                                                                                                        |
| `src/assets/images/wadi-rum-hero.jpg`   | Wadi Rum desert landscape          | Middle East Minorities     | CC BY 4.0    | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wadi_Rum_desert_landscape,_Jordan,_2018.jpg)                                                                                                   |
| `src/assets/images/wadi-rum-camels.jpg` | Camels in the Wadi Rum desert      | John Romano D'Orazio       | CC BY-SA 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Camels_in_the_Wadi_Rum_desert.jpg)                                                                                                             |
| `src/assets/images/dead-sea-hero.jpg`   | Dead Sea salt shoreline            | Bernard Gagnon             | CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dead_Sea,_Jordan_02.jpg)                                                                                                                       |
| `src/assets/images/dead-sea-salt.jpg`   | Dead Sea salt crystals             | Petar Milošević            | CC BY-SA 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dead_Sea_salt_crystals.jpg)                                                                                                                    |
| `src/assets/images/jerash-forum.jpg`    | Oval Plaza (Forum Romanum), Jerash | Petar Milošević            | CC BY-SA 4.0 | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Oval_Plaza_(Forum_Romanum,_Gerasa_-_Jerash,_Jordan)_-_%D8%B3%D8%A7%D8%AD%D8%A9_%D8%A7%D9%84%D9%86%D8%AF%D9%88%D8%A9,_%D8%AC%D8%B1%D8%B4.jpg>) |
| `src/assets/images/jerash-hero.jpg`     | Jerash Oval Plaza colonnade        | Freedom's Falcon           | CC BY-SA 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jerash_Oval_Plaza_020.jpg)                                                                                                                     |
| `src/assets/images/aqaba-hero.jpg`      | Aqaba Red Sea sunset               | Arian Zwegers              | CC BY 2.0    | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Aqaba,_Red_Sea,_sunset_(6737672001).jpg>)                                                                                                     |
| `src/assets/images/aqaba-beach.jpg`     | Sunset at Tala Bay, Aqaba          | Martin Nikolaj Christensen | CC BY 2.0    | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Sunset_from_Radisson_Blu_in_Tala_Bay,_Aqaba_(6156241010).jpg>)                                                                                |
| `src/assets/images/amman-citadel.jpg`   | Umayyad gateway at Amman Citadel   | Diego Delso                | CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:View_of_the_Amman_Citadel,_Jordan4.jpg)                                                                                                        |
