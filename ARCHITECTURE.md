# Architecture Document — Nearshore.io Landing Page

## Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | **Next.js 14 (App Router)** | Modern React framework with static export support, image optimization, and SEO. Perfect for landing pages. |
| Styling | **Tailwind CSS 3** | Utility-first CSS for rapid, consistent UI. Great for pixel-perfect Figma-to-code translation. |
| Language | **TypeScript** | Type safety and better developer experience. |
| Fonts | **Google Fonts (Epilogue, DM Sans, Roboto Flex, Inter)** | All fonts used in the Figma design, loaded via `next/font/google`. |
| Icons | **Custom SVGs (Vuesax Linear style)** | The design uses Vuesax icons. We'll include them as inline SVGs for full control. |
| Deployment | **Render (Static Site)** | Static export via `output: 'export'` for CDN delivery. |

## Build Strategy

**Static export** -- no server-side rendering or API routes needed. Next.js generates pure HTML/CSS/JS in the `out/` directory. This is ideal for a landing page: fast load times, CDN-friendly, zero server costs.

## Folder Structure

```
/
├── ARCHITECTURE.md
├── PLAN.md
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── postcss.config.mjs
├── public/
│   └── images/            # Hero, team photos, blog thumbnails, logos, decorative SVGs
├── src/
│   ├── app/
│   │   ├── layout.tsx     # Root layout (html, body, fonts, metadata)
│   │   ├── page.tsx       # Landing page (composes all sections in order)
│   │   └── globals.css    # Tailwind directives + CSS custom properties + gradient utilities
│   └── components/
│       ├── layout/
│       │   ├── Header.tsx         # Navbar with logo, nav pill, dropdown, CTA
│       │   └── Footer.tsx         # Multi-column footer with subscribe + social
│       ├── sections/
│       │   ├── HeroSection.tsx           # Hero with gradient overlay + text + CTA
│       │   ├── TeamsSection.tsx           # "Multidisciplinary Teams" wide card with 3 columns
│       │   ├── ServicesSection.tsx        # 6 service cards in 2x3 grid
│       │   ├── TechnologiesSection.tsx    # "Trusted by" with logo strip
│       │   ├── TestimonialsSection.tsx    # Testimonial cards carousel
│       │   ├── WhyChooseUsSection.tsx     # 4 "why us" cards with gradient variants
│       │   ├── BlogSection.tsx           # Blog/insights cards carousel
│       │   ├── CrewSection.tsx           # Circular team photos + CTA
│       │   └── CTASection.tsx            # Large gradient CTA banner
│       └── ui/
│           ├── Button.tsx         # Pill button (blue, green, white variants)
│           ├── ServiceCard.tsx    # Icon + title + description card
│           ├── TestimonialCard.tsx # Stars + quote + reviewer card
│           ├── WhyUsCard.tsx      # Title + description, gradient bg variants
│           ├── BlogCard.tsx       # Image + title + description + author
│           ├── ArrowButton.tsx    # Circular carousel nav button
│           ├── GradientText.tsx   # CSS gradient clip text utility
│           ├── SectionHeading.tsx # Consistent section title pattern
│           └── Container.tsx      # Max-width content wrapper (1344px)
```

## Component Breakdown

### Layout
- **Header** -- Sticky navbar: logo, nav pill with links (Home active), dropdown, "Schedule a Call" CTA
- **Footer** -- 4-column layout (Product, Information, Company, Subscribe) + bottom bar with legal links and social icons

### Sections (in page order)
1. **HeroSection** -- Background image with white-to-transparent gradient overlay, tagline, heading, subtitle, green CTA
2. **TeamsSection** -- Heading with gradient word, wide 3-column card (Front-end, Back-end, Data Analysts)
3. **ServicesSection** -- Section title with decorative blob, 2x3 grid of service cards
4. **TechnologiesSection** -- Light bg section, "Trusted by" heading, logo strip (Samsung, Microsoft, Google, LG, Sony), CTA
5. **TestimonialsSection** -- Left decorative graphic, right heading, horizontal card carousel with nav arrows
6. **WhyChooseUsSection** -- Light bg, heading with gradient "Success", 4 cards (2 white, 2 gradient), nav arrows
7. **BlogSection** -- "Our Latest Insights" heading, 4 blog cards in horizontal scroll, nav arrows
8. **CrewSection** -- 5 overlapping circular profile photos with labels, heading, CTA
9. **CTASection** -- Large blue gradient card with white heading and white CTA button

### Reusable UI
- **Button** -- 3 variants: blue (`#3171DE`), green (`#66B066`), white (with purple text `#5E5DEF`)
- **ServiceCard** -- Vuesax icon, title, description. 385x321px, rounded-[35px], shadow
- **TestimonialCard** -- 5 stars, quote title, quote body, divider, company logo + reviewer info
- **WhyUsCard** -- Title + description. Supports white bg or gradient bg (green-yellow, blue) variants
- **BlogCard** -- Thumbnail image, title, description, author line
- **ArrowButton** -- 65x65px circle, left or right arrow icon
- **GradientText** -- Applies CSS `background-clip: text` gradient to specific words
- **Container** -- Centers content at max-width 1344px with horizontal padding

## Design Tokens (CSS Custom Properties)

```css
:root {
  /* Primary */
  --color-primary: #3171DE;
  --color-primary-dark: #3056D3;
  --color-primary-light: #4AC0F2;
  --color-green: #66B066;
  --color-gold: #F3BC4C;
  --color-purple: #704AF2;
  --color-purple-cta: #5E5DEF;

  /* Neutrals */
  --color-heading: #3D3D3D;
  --color-body: #525252;
  --color-dark-navy: #0A142F;
  --color-neutral-800: #1E1B39;
  --color-neutral-600: #6E6C83;
  --color-neutral-400: #DEDEE9;
  --color-neutral-300: #F0F0F6;

  /* Backgrounds */
  --color-bg-light: #F7F7FD;
  --color-bg-white: #FFFFFF;

  /* Shadows */
  --shadow-card: 0px 5.662px 14.154px rgba(0, 0, 0, 0.13);
  --shadow-testimonial: 0px 2.887px 8.662px rgba(13, 10, 44, 0.06);

  /* Border Radius */
  --radius-card: 35.386px;
  --radius-button: 50px;
  --radius-testimonial: 21.655px;
  --radius-blog: 30px;
  --radius-blog-image: 15px;
}
```

## Typography

All fonts loaded via `next/font/google` in `layout.tsx`:

| Font | CSS Variable | Usage |
|------|-------------|-------|
| Epilogue | `--font-epilogue` | Headings, body text, buttons, navigation (primary font) |
| DM Sans | `--font-dm-sans` | Testimonial cards |
| Roboto Flex | `--font-roboto-flex` | "TECH SERVICES" tag only |
| Inter | `--font-inter` | Dropdown button text only |

## Naming Conventions

- **Files:** PascalCase for components (`HeroSection.tsx`), camelCase for utilities
- **Components:** PascalCase (`HeroSection`, `ServiceCard`)
- **Props interfaces:** `ComponentNameProps` (e.g. `ButtonProps`, `ServiceCardProps`)
- **CSS:** Tailwind utilities; custom classes in globals.css use kebab-case
- **Variables/functions:** camelCase

## Build & Dev Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server at localhost:3000 |
| `npm run build` | Build static export to `out/` |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint |

## Deployment (Render)

- **Service type:** Static Site
- **Build command:** `npm run build`
- **Publish directory:** `out`
- **No environment variables required** (pure static site)

## Responsive Strategy

The Figma design is desktop-only (1440px). Responsive breakpoints:
- **Desktop:** >= 1280px -- match Figma design pixel-for-pixel
- **Tablet:** 768px-1279px -- 2-column card grids, reduced padding, horizontal nav preserved
- **Mobile:** < 768px -- single column, hamburger menu, stacked sections, swipeable carousels
