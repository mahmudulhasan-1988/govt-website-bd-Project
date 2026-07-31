# Government Tourism Website — Implementation Plan
**Stack:** React (Vite) + Tailwind CSS + Framer Motion
**Purpose:** Hand this document to an AI coding agent (Claude Code, Cursor, etc.) as the build spec.

---

## 1. Project Goal & Scope

Build a modern, fast, accessible tourism website for a government tourism board. It should feel trustworthy (gov site) but visually modern and inviting (tourism site) — not sterile/bureaucratic. Key sections: Navbar, Hero Slider/Banner, Famous Places (complex grid), Places to Go, Footer, plus supporting pages (Events, Travel Updates, About Us).

---

## 2. Tech Stack & Dependencies

| Purpose | Package |
|---|---|
| Build tool | Vite (React template) |
| Styling | Tailwind CSS v4 |
| Routing | react-router-dom |
| Animation | framer-motion |
| Icons | lucide-react |
| Slider/Carousel | swiper (or embla-carousel-react) |
| Scroll animations | framer-motion `whileInView` (no extra lib needed) |
| Forms (contact/newsletter) | react-hook-form + zod (validation) |
| Fonts | Google Fonts via `<link>` or `@fontsource` |
| SEO | react-helmet-async |
| Image optimization | native `loading="lazy"`, consider `vite-imagetools` |

### Setup commands
```bash
npm create vite@latest tourism-website -- --template react
cd tourism-website
npm install
npm install -D tailwindcss @tailwindcss/vite
npm install react-router-dom framer-motion lucide-react swiper react-hook-form zod @hookform/resolvers react-helmet-async
```

---

## 3. Folder Structure

```
src/
├── assets/              # images, icons, illustrations
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── MobileMenu.jsx
│   ├── home/
│   │   ├── HeroSlider.jsx
│   │   ├── FamousPlacesGrid.jsx
│   │   ├── PlacesToGo.jsx
│   │   ├── EventsPreview.jsx
│   │   └── Newsletter.jsx
│   ├── ui/              # reusable primitives
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Badge.jsx
│   │   └── LoadingSpinner.jsx
│   └── shared/
│       ├── PageHero.jsx        # sub-page banner (Events, About, etc.)
│       └── AnimatedCounter.jsx
├── pages/
│   ├── Home.jsx
│   ├── PlacesToVisit.jsx
│   ├── PlaceDetail.jsx
│   ├── Events.jsx
│   ├── EventDetail.jsx
│   ├── TravelUpdates.jsx
│   ├── AboutUs.jsx
│   └── NotFound.jsx
├── data/                # static/mock JSON until backend/CMS is wired up
│   ├── places.js
│   ├── events.js
│   └── updates.js
├── hooks/
│   ├── useScrollDirection.js
│   └── useMediaQuery.js
├── lib/
│   └── animations.js    # shared framer-motion variants
├── router.jsx
├── App.jsx
├── main.jsx
└── index.css
```

---

## 4. Design System (define before building components)

Have the agent set this up first in `tailwind.config.js` / `index.css` so every component is visually consistent.

- **Color palette:** primary (e.g. deep teal/blue — trust), accent (warm terracotta/gold — tourism warmth), neutral grays, success/warning for travel alerts. Keep good contrast (government site → accessibility matters, aim WCAG AA).
- **Typography:** one display font for headings (e.g. Playfair Display / Fraunces for elegance) + one clean sans for body (Inter / Manrope).
- **Spacing/radius scale:** consistent `rounded-2xl`/`rounded-3xl` for cards, generous section padding (`py-20 md:py-28`).
- **Shadows:** soft, layered shadows for cards (avoid harsh default Tailwind shadow-md everywhere).
- **Motion tokens:** define standard durations/easings in `lib/animations.js` (e.g. `fadeUp`, `staggerContainer`, `scaleIn`) so animations feel consistent, not random per component.

---

## 5. Component-by-Component Plan

### 5.1 Navbar
- Sticky, transparent-over-hero → solid on scroll (use `useScrollDirection`/scroll listener + framer-motion background transition).
- Menu items: Home, Places to Visit, Events, Travel Updates, About Us.
- Active link indicator (animated underline with `layoutId` in framer-motion).
- Right side: search icon (optional), language switcher (common for gov sites), CTA button ("Plan Your Trip").
- Mobile: hamburger → animated slide-in drawer (`MobileMenu.jsx`) with staggered link entrance.
- Accessibility: keyboard-navigable, `aria-expanded` on toggle, focus trap in mobile drawer.

### 5.2 Hero Slider / Banner
- Full-width, full-viewport-height (or ~85vh) slider using Swiper.
- Each slide: full-bleed image (or Ken Burns zoom effect via CSS), gradient overlay for text legibility, headline + subtext + CTA button, animated in with framer-motion on slide change.
- Autoplay with pause-on-hover, manual arrows, and dot/progress indicators.
- Include a search/filter bar overlapping the bottom edge of the slider (common modern tourism-site pattern) — e.g. "Where do you want to go?" with destination/date inputs.

### 5.3 Famous Places — Complex Grid
This is the visually distinctive section — use an **asymmetric bento-style grid**, not a uniform 3-column grid.

- Example layout (12-col grid): 1 large featured card spanning 2 rows/cols, 2-3 medium cards, several small cards — using `grid-cols-4 md:grid-cols-6 lg:grid-cols-12` + `col-span-*`/`row-span-*` per card.
- Each card: image, place name, short tag/category, hover state (image scale-up + overlay reveal with framer-motion `whileHover`).
- Cards animate in on scroll with staggered `whileInView` (fade + slight translate-y).
- Clicking a card routes to `PlaceDetail.jsx`.
- Make grid responsive: collapses to single column stack on mobile, keep 1-2 featured cards larger.

### 5.4 "Places to Go" Section
- Could be a horizontally-scrollable carousel (Swiper, `slidesPerView: auto`) of destination cards — different visual treatment from the bento grid above for variety.
- Each card: image, location name, short description, "Explore" link with animated arrow icon on hover.
- Optional: category filter tabs above (e.g. Beaches, Mountains, Heritage, City) with animated tab indicator, filtering cards with `AnimatePresence` for smooth add/remove transitions.

### 5.5 Events Preview (Home) + Events Page
- Home: preview of 3-4 upcoming events in card format with date badges.
- Full Events page: filterable list/grid by month or category, each event card links to `EventDetail.jsx`.

### 5.6 Travel Updates Page
- Important for a gov tourism site: advisories, weather alerts, visa/entry info, safety notices.
- Use color-coded status badges (info/warning/critical) and a clean list/accordion layout.
- Consider a "last updated" timestamp per item for credibility.

### 5.7 About Us Page
- Mission/vision, stats section (animated counters — visitors per year, destinations, etc. using `AnimatedCounter.jsx` triggered on scroll into view), team/ministry info, contact details.

### 5.8 Footer
- Columns: Quick Links (nav mirror), Explore (top destinations), Resources (Travel Updates, FAQs, Contact), Contact info + social icons.
- Newsletter signup with validated form (react-hook-form + zod).
- Gov-required elements: official logo/emblem, links to official government portal, accessibility statement, privacy policy, terms of use.
- Subtle background pattern or gradient to match brand, not just plain gray-900 default.

---

## 6. Animation Guidelines (give this to the agent explicitly)

- Use **framer-motion** consistently: `whileInView` + `viewport={{ once: true }}` for scroll-reveal on all sections.
- Stagger children in grids/lists via `staggerChildren` in a parent `variants` object — avoid animating every child individually with hardcoded delays.
- Page transitions: wrap routed pages in `AnimatePresence` for smooth fade/slide between pages.
- Micro-interactions: buttons (scale on tap/hover), cards (lift + shadow on hover), nav links (underline slide).
- **Respect `prefers-reduced-motion`** — wrap animation config to disable/reduce motion for accessibility.
- Keep animations subtle and fast (150–400ms) — avoid gimmicky/slow effects that hurt perceived performance.

---

## 7. Data Layer

- Start with static JSON in `src/data/` (places.js, events.js, updates.js) so the frontend is fully functional without a backend.
- Structure data with an eventual CMS/API in mind (consistent `id`, `slug`, `title`, `image`, `description`, `category`, `date` fields) so swapping to a real API later is a drop-in replacement (e.g. via a small `services/api.js` abstraction layer).

---

## 8. Non-Functional Requirements (important for a government site)

- **Accessibility:** semantic HTML, alt text on all images, sufficient color contrast, keyboard navigation, focus states, ARIA labels on interactive elements. Aim for WCAG 2.1 AA.
- **Performance:** lazy-load images/routes (`React.lazy` + `Suspense` for pages), optimize/compress images, code-split by route.
- **SEO:** proper meta tags per page via `react-helmet-async`, semantic heading hierarchy, descriptive alt text, sitemap consideration.
- **Responsiveness:** mobile-first, test at 375px, 768px, 1024px, 1440px breakpoints.
- **Multi-language readiness (optional but common for gov sites):** structure text content so i18n (e.g. `react-i18next`) can be added later without a rewrite.

---

## 9. Build Order (recommended sequence for the agent)

1. Scaffold Vite + Tailwind, set up design tokens (colors, fonts) in config.
2. Build shared UI primitives (`Button`, `Card`, `SectionHeading`) and `lib/animations.js` variants.
3. Build layout shell: `Navbar`, `Footer`, `App.jsx` routing skeleton.
4. Build Home page sections in order: HeroSlider → FamousPlacesGrid → PlacesToGo → EventsPreview → Newsletter.
5. Build remaining pages: Places to Visit (list) + Place Detail, Events (list) + Event Detail, Travel Updates, About Us.
6. Add page-transition animations and polish micro-interactions.
7. Accessibility & responsive QA pass.
8. Performance pass (lazy loading, image optimization, Lighthouse audit).

---

## 10. Prompt Snippet to Give Your AI Agent

You can paste something like this as the first instruction to your coding agent:

> Build a React (Vite) + Tailwind CSS tourism website for a government tourism board following the attached implementation plan. Use framer-motion for animations, react-router-dom for routing, and Swiper for the hero slider and horizontal place carousels. Start by scaffolding the project and design tokens, then build components in the order listed in section 9. Use the folder structure in section 3 exactly. Keep animations subtle, respect prefers-reduced-motion, and ensure WCAG AA accessibility throughout.

---

**Next step suggestion:** If you'd like, I can also generate a starter Tailwind color/typography config, or mock JSON data for places/events, to hand off alongside this plan.
