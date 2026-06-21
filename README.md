# Ember & Oak

A premium cafe & restaurant website for **Ember & Oak**, built with Next.js 15 (App Router) and JavaScript only. Production-ready: full SEO metadata, structured data, sitemap, robots.txt, and a complete six-page site.

## Tech Stack

- **Next.js 15** — App Router, Metadata API, file-based SEO (`sitemap.js`, `robots.js`)
- **JavaScript only** — no TypeScript anywhere in the project
- **Tailwind CSS** — custom design token system (`Char` / `Ember` / `Oak` / `Brass` / `Linen` / `Ash`)
- **Framer Motion** — page-load choreography, scroll reveals, the ember-trail signature motif
- **React Hook Form + Zod** — reservation and contact forms, fully validated
- **Swiper.js** — menu highlights and testimonials carousels
- **next-themes** — dark/light mode, defaulting to the brand's signature dark "Char" theme
- **Lucide React + React Icons** — UI icons and social icons
- **Unsplash imagery** — every photo in `config/site.js` is a live remote URL, no local placeholders

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## All Routes

| Route             | Page                                                          |
|--------------------|----------------------------------------------------------------|
| `/`                | Homepage — 9 composed sections                                  |
| `/menu`            | Searchable, filterable full menu                                |
| `/about`           | Story, chef bio, team, awards, timeline                         |
| `/gallery`         | Masonry photo gallery with category filtering + lightbox        |
| `/reservations`    | Reservation form (React Hook Form + Zod) with WhatsApp booking   |
| `/contact`         | Contact form, hours, map, FAQ accordion                         |
| `/sitemap.xml`     | Auto-generated from `app/sitemap.js`                             |
| `/robots.txt`      | Auto-generated from `app/robots.js`                               |

Every internal link in the project (nav config, CTAs, footer) was cross-checked against this table — see **SEO & Production** below.

## Project Structure

```
ember-and-oak/
├── app/
│   ├── layout.js              # Root layout: fonts, metadata, multi-schema JSON-LD, ThemeProvider
│   ├── page.js                 # Homepage — composes all 9 sections
│   ├── loading.js               # App Router loading boundary -> <LoadingScreen />
│   ├── globals.css             # Tailwind layers + light/dark CSS variables
│   ├── sitemap.js              # /sitemap.xml — all 6 routes, tuned priority/frequency
│   ├── robots.js               # /robots.txt
│   ├── menu/page.js             # /menu — banner + MenuGrid (search, filter, dynamic categories)
│   ├── about/page.js             # /about — Story, Chef, Team, Awards, Timeline + closing CTA
│   ├── gallery/page.js            # /gallery — banner + GalleryGrid (masonry + category filter)
│   ├── reservations/page.js        # /reservations — banner + ReservationForm + sidebar
│   └── contact/page.js              # /contact — server wrapper (metadata + JSON-LD) around ContactPageContent
├── components/
│   ├── providers/theme-provider.js   # next-themes wrapper
│   ├── ui/
│   │   ├── button.js                  # polymorphic Button (link or <button>)
│   │   ├── card.js                     # Card, CardImage, CardHeader/Title/Description/Content/Footer
│   │   ├── container.js                 # max-width layout wrapper
│   │   ├── section-header.js             # eyebrow + title + subtitle block (default/inverted tone)
│   │   ├── theme-toggle.js                # dark/light toggle (default + ghost variants)
│   │   ├── loading-screen.js               # branded full-screen loading state
│   │   ├── scroll-to-top.js                 # floating "back to top" button
│   │   ├── modal.js                          # accessible dialog (portal + focus trap)
│   │   └── lightbox.js                        # full-screen image viewer (shared site-wide)
│   ├── motion/reveal.js                # <Reveal>, <StaggerGroup>, <StaggerItem>
│   ├── menu/                            # /menu components (PascalCase .jsx)
│   │   ├── MenuGrid.jsx                  # owns search/filter state
│   │   ├── MenuFilter.jsx                 # controlled search input, category pills, tag chips
│   │   └── MenuCard.jsx                    # single dish card
│   ├── gallery/GalleryGrid.jsx          # category filter + CSS-columns masonry grid
│   ├── about/                           # /about components (PascalCase .jsx)
│   │   ├── StorySection.jsx
│   │   ├── ChefSection.jsx
│   │   ├── TeamSection.jsx
│   │   ├── AwardsSection.jsx
│   │   └── TimelineSection.jsx
│   ├── reservation/ReservationForm.jsx  # RHF + Zod form, date/time/guests, WhatsApp send
│   ├── contact/
│   │   ├── ContactPageContent.jsx        # client UI for /contact (banner, form, FAQ, map)
│   │   ├── ContactForm.jsx                # RHF + Zod form with char-counter
│   │   └── GoogleMap.jsx                   # no-API-key embed with loading skeleton
│   ├── sections/                        # homepage sections (PascalCase .jsx)
│   │   ├── Hero.jsx
│   │   ├── FeaturedDishes.jsx
│   │   ├── AboutPreview.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── MenuPreview.jsx
│   │   ├── GalleryPreview.jsx
│   │   ├── Testimonials.jsx
│   │   ├── ReservationCTA.jsx
│   │   └── MapPreview.jsx
│   └── layout/                          # Header.jsx + Footer.jsx — global site chrome
├── lib/
│   ├── utils.js                  # cn(), formatCurrency(), slugify(), getTodayHours()
│   ├── animations.js              # shared Framer Motion variants
│   ├── icon-map.js                 # config icon-name strings -> lucide-react components
│   ├── metadata.js                  # buildMetadata() — shared per-page Metadata builder
│   ├── hooks/use-overlay-effects.js  # useMounted, useScrollLock, useEscapeKey, useFocusTrap
│   └── schemas/
│       ├── reservation.js            # Zod schema + buildWhatsAppMessage()
│       └── contact.js                 # Zod schema
├── config/
│   └── site.js                  # Single source of truth for all site content
├── public/
│   ├── icon.svg                  # Real, hand-coded SVG favicon (brand mark)
│   └── manifest.json              # Real PWA manifest
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
├── jsconfig.json
└── package.json
```

## Design System

The visual identity is built around the brand's own material world — fire and wood — rather than a generic template palette:

| Token     | Role                                              |
|-----------|----------------------------------------------------|
| `Char`    | Primary dark surface (the brand's default theme)   |
| `Ember`   | Primary accent — CTAs, focus rings, glow effects   |
| `Oak`     | Secondary accent — dividers, secondary surfaces    |
| `Brass`   | Tertiary accent — fine details, underlines         |
| `Linen`   | Light-mode background                              |
| `Ash`     | Muted text                                         |

Typography pairs **Fraunces** (display, with an italic cut used for emphasis words) with **Plus Jakarta Sans** (body/UI). Both load via `next/font/google` in `app/layout.js`.

Dark mode is the site's signature look (`defaultTheme="dark"`), with a fully working light mode available via the toggle in the hero.

## UI System

A shared set of primitives that every page is built from:

- **Button** (`components/ui/button.js`) — renders a `<Link>` when given `href`, otherwise a `<button>`. Variants: `primary`, `secondary`, `outline`, `ghost`, `link`. Supports `icon`, `iconPosition`, and `isLoading`.
- **Card** (`components/ui/card.js`) — `Card`, `CardImage`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- **Container** (`components/ui/container.js`) — width-capped wrapper with `size="sm | default | lg | full"`.
- **SectionHeader** (`components/ui/section-header.js`) — eyebrow + title + subtitle, with a `tone="inverted"` variant for dark (Oak) backgrounds.
- **Animation utilities** (`lib/animations.js` + `components/motion/reveal.js`) — `<Reveal>`, `<StaggerGroup>`, `<StaggerItem>`, all respecting `prefers-reduced-motion`.
- **Theme switcher** (`components/ui/theme-toggle.js`) — `default` and `ghost` variants.
- **LoadingScreen** (`components/ui/loading-screen.js`) — wired into `app/loading.js`.
- **ScrollToTop** (`components/ui/scroll-to-top.js`) — mounted globally in `app/layout.js`.
- **Modal** (`components/ui/modal.js`) — portal-rendered dialog with scroll lock, Escape-to-close, focus trap.
- **Lightbox** (`components/ui/lightbox.js`) — full-screen image viewer, reused by both `GalleryPreview` (homepage) and `GalleryGrid` (`/gallery`) — one implementation site-wide.

> **Naming convention:** reusable primitives in `components/ui/`, `components/motion/`, and `lib/` use lowercase kebab-case filenames. Page-level building blocks (sections, menu, gallery, about, reservation, contact) use PascalCase `.jsx` filenames.

## Homepage Sections

`app/page.js` composes nine sections: **Hero** (photo crossfade + ember-trail motif + stats), **FeaturedDishes** (Swiper carousel of `popular: true` items), **AboutPreview**, **WhyChooseUs** (4-up staggered grid), **MenuPreview** (animated category tabs), **GalleryPreview** (8-image grid + Lightbox), **Testimonials** (Swiper on the inverted Oak surface), **ReservationCTA** (full-bleed banner with today's hours), and **MapPreview** (embedded map, no API key). Every section pulls its copy from `config/site.js`.

## Site Chrome (Header & Footer)

`components/layout/Header.jsx` is mounted globally in `app/layout.js`, above `{children}`. On the homepage it starts transparent over the full-bleed Hero and solidifies after a 40px scroll threshold; on every other page it's solid from the start, and a small spacer (rendered by the same component) reserves the header's height so inner-page banners aren't covered. It shows the active route via a Framer Motion `layoutId` underline, includes the `ThemeToggle` built in Part 2, and opens a portal-rendered, focus-trapped slide-in mobile menu below `lg:` (reusing the same `useScrollLock`/`useEscapeKey`/`useFocusTrap` hooks as Modal and Lightbox). The Hero's own previous logo/theme-toggle top bar was removed since the Header now owns that role site-wide.

`components/layout/Footer.jsx` renders brand info, a nav column, a contact/hours column, and a newsletter signup (React Hook Form + a small inline Zod email schema) across four columns, plus a bottom bar with dynamic copyright year and the legal links from `siteConfig.footer.legalLinks`.

## Menu System (`/menu`)

`MenuGrid` owns all browsing state: dynamic categories generated from `siteConfig.menu.categories`, case-insensitive search across name + description, and multi-select dietary tag filtering (AND logic — a dish must match every selected tag). Emits `Menu`/`MenuSection`/`MenuItem` JSON-LD plus a `BreadcrumbList`.

## Gallery System (`/gallery`)

`GalleryGrid` uses pure-CSS masonry (`columns-2 sm:columns-3 lg:columns-4` + `break-inside-avoid` — no extra dependency) with real per-image `width`/`height` values, dynamic category pills, and the shared `Lightbox`. Emits `ImageGallery` + `BreadcrumbList` JSON-LD.

## About System (`/about`)

Five sections in order: **StorySection** (narrative + stat strip), **ChefSection** (full bio, credentials, pull-quote), **TeamSection** (6-person staggered grid), **AwardsSection** (6 awards on the inverted Oak surface), **TimelineSection** (alternating left/right milestones, 2014–2024). Emits `AboutPage` + `Person` (chef) + `BreadcrumbList` JSON-LD.

## Reservation System (`/reservations`)

`ReservationForm` uses React Hook Form + a Zod schema (`lib/schemas/reservation.js`) covering name, email, phone, a native date picker (min = today), a time-slot `<select>`, guest count, optional occasion, and notes. Both the "Confirm Reservation" and "Book via WhatsApp" actions run full validation before submitting — the WhatsApp path encodes the validated form data into a pre-filled `wa.me` message via `buildWhatsAppMessage()`. Large parties (7+) are routed to WhatsApp/phone directly per `siteConfig.reservation.policy`. Emits `FoodEstablishment` + `BreadcrumbList` JSON-LD.

## Contact System (`/contact`)

`app/contact/page.js` is a server component (so it can export `metadata` and `FAQPage` JSON-LD) that renders the client `ContactPageContent`, which contains: a quick-contact strip (phone/email/WhatsApp), `ContactForm` (RHF + Zod, live character counter), an hours/address/social sidebar, an FAQ accordion, and `GoogleMap` (no-API-key embed with a loading skeleton).

## SEO & Production

- **Metadata** — every page uses the shared `buildMetadata()` helper (`lib/metadata.js`), which generates a consistent title, description, canonical URL, Open Graph block, and Twitter Card from a single `{ title, description, path, image }` input. The root `app/layout.js` sets the site-wide defaults (title template, keywords, robots directives, theme-color) that every page inherits and extends.
- **Open Graph & Twitter Cards** — every page declares its own `openGraph.images` and `twitter.images` (falling back to `siteConfig.ogImage`), `card: "summary_large_image"`, and `creator`/`site` set to `siteConfig.twitterHandle`.
- **JSON-LD structured data** — `app/layout.js` emits a global `@graph` with `Restaurant`, `WebSite` (with `SearchAction` for a Sitelinks Searchbox), and a root `BreadcrumbList`. Each page additionally emits its own schema: `Menu`/`MenuSection`/`MenuItem` (`/menu`), `ImageGallery` (`/gallery`), `AboutPage` + `Person` (`/about`), `FoodEstablishment` (`/reservations`), and `ContactPage` + `FAQPage` (`/contact`) — every page also contributes a page-specific `BreadcrumbList`.
- **`sitemap.xml`** (`app/sitemap.js`) — lists all six routes with tuned `changeFrequency`/`priority` (homepage and menu/reservations weekly at the top, about/gallery monthly, contact yearly).
- **`robots.txt`** (`app/robots.js`) — allows all crawlers, disallows `/api/`, `/_next/`, `/static/`, and declares the sitemap URL.
- **Icons & manifest** — `public/icon.svg` (a real, hand-coded SVG brand mark) and `public/manifest.json` (a valid PWA manifest) are wired into `app/layout.js`. A binary `favicon.ico` and `apple-touch-icon.png` are **not** included (these require raster image export, not code) — see the deployment checklist below.

### Route audit performed for this part

Every internal `href` in the codebase was cross-checked against the six real routes. This caught a real bug: `siteConfig.ctas.reservation.href` and the `nav` array still pointed at `/reservation` (singular) from earlier parts, while the actual page built in Part 7 is `/reservations` (plural) — every reservation button site-wide (Hero, the homepage ReservationCTA section, and the About page's closing CTA) would have 404'd. **Fixed** in `config/site.js`. All `@/` imports across every file were also resolved against the filesystem with no missing paths.

## Pre-Launch Checklist

A few items are intentionally out of scope for this build and should be handled before going live:

- [ ] **Legal pages** — the Footer's legal links now point to `/privacy` and `/terms`, which aren't built yet. Add those two pages before launch so the links aren't dead.
- [ ] **Binary icons** — add a real `favicon.ico` (32×32) and `apple-touch-icon.png` (180×180) to `/public`, exported from your actual logo.
- [ ] **OG image** — `siteConfig.ogImage` currently points at an Unsplash photo; replace with a purpose-built 1200×630 social share image before launch.
- [ ] **Real reservation/contact backends** — both forms currently simulate submission client-side. Wire `onSubmit` in `ReservationForm.jsx` and `ContactForm.jsx` to real API routes (or a service like Formspree/Resend) before launch.
- [ ] **Google Search Console** — add your verification token to the empty `verification.google` field in `app/layout.js`.
- [ ] **WhatsApp number** — `siteConfig.contact.whatsappHref` uses a placeholder-format number matching the existing phone; confirm it before launch.

## Editing Content

Everything visitor-facing — restaurant name, contact details, hours, navigation, hero copy, menu items, gallery images, testimonials, team bios, awards, timeline, reservation settings, and footer content — lives in `config/site.js`. Update that file and the change propagates everywhere it's referenced.

## Images

All imagery is sourced from Unsplash via `next/image` remote URLs (no local files). Remote access is whitelisted in `next.config.js` for `images.unsplash.com`, `plus.unsplash.com`, and `images.pexels.com`. Swap any URL in `config/site.js` to replace an image — no code changes required elsewhere.

## Deployment

### Recommended: Vercel (zero-config)

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository — Vercel auto-detects Next.js, no configuration needed.
3. Before deploying, set `siteConfig.url` in `config/site.js` to your real production domain (this value feeds `metadataBase`, canonical URLs, the sitemap, and every JSON-LD `url`/`@id` field).
4. Deploy. Vercel builds with `next build` and serves `/sitemap.xml` and `/robots.txt` automatically from `app/sitemap.js` and `app/robots.js`.
5. Add your custom domain under Project Settings → Domains, and update `siteConfig.url` again if it changes.
6. Submit `https://yourdomain.com/sitemap.xml` to Google Search Console once the domain is verified (see Pre-Launch Checklist above).

### Alternative: any Node host (Railway, Render, a VPS, etc.)

```bash
npm install
npm run build
npm run start   # serves on port 3000 by default; set PORT to override
```

Put a reverse proxy (Nginx, Caddy) in front for TLS, or use the host's built-in HTTPS if provided.

### Environment variables

This project currently requires none — all content lives in `config/site.js` and the Google Maps embed uses a no-API-key `q=` URL. If you wire up real reservation/contact form backends (see checklist above), add the relevant API keys/secrets as environment variables on your hosting platform at that point.

### Post-deploy verification

- [ ] Visit `/sitemap.xml` and `/robots.txt` directly and confirm both render correctly with your real domain.
- [ ] Test all six routes (`/`, `/menu`, `/about`, `/gallery`, `/reservations`, `/contact`) for 200 responses.
- [ ] Run the deployed homepage through [Google's Rich Results Test](https://search.google.com/test/rich-results) to confirm the `Restaurant`/`WebSite` JSON-LD validates.
- [ ] Run a Lighthouse pass (SEO, Accessibility, Performance) on the homepage and `/menu`.
- [ ] Confirm dark mode persists correctly and the light-mode toggle works in production.
