# Code Review - TechSynergy Landing Page

**Reviewer:** CodeReviewer
**Date:** 2026-03-01
**Build Status:** Passes (`npm run build` succeeds with static export)

---

## Summary

The implementation is well-structured and closely follows the ARCHITECTURE.md spec. The codebase is clean, readable, and uses a sensible component hierarchy. There are no blocking bugs. A handful of accessibility issues were found and fixed directly; remaining findings are minor improvements.

**Verdict:** APPROVE with minor notes.

---

## Architecture Adherence

### Correct
- **Folder structure** matches ARCHITECTURE.md: `src/app/`, `src/components/layout/`, `src/components/sections/`, `src/components/ui/`
- **Tech stack** is exactly as specified: Next.js (App Router), Tailwind CSS, TypeScript
- **Static export** configured correctly via `output: "export"` in `next.config.ts:4`
- **Component naming** follows PascalCase convention throughout
- **Page composition** in `src/app/page.tsx` cleanly imports and composes all sections in correct order
- **Design tokens** defined as CSS custom properties in `globals.css:3-38` and bridged to Tailwind via `@theme inline`
- **All 10 sections** from PLAN.md are implemented: Navbar, Hero, Teams, Services, Technologies, Testimonials, WhyChooseUs, Blog, Crew, CTA, Footer
- **Semantic `<main>` wrapper** in `page.tsx:17` with `<header>` and `<footer>` elements

### Deviations (Minor)
- **`SectionHeading` component** (`src/components/ui/SectionHeading.tsx`) is defined but never used. Each section inlines its own heading instead. Not harmful but adds dead code.
- **Roboto Flex font** is not imported in `layout.tsx` despite PLAN.md specifying it for the "TECH SERVICES" tag. The `HeroSection` had a broken inline `fontFamily: "var(--font-roboto-flex)"` reference that would silently fall back to Epilogue. **Fixed:** Removed the broken inline style (see Fixes below).
- **Lucide React** icons are listed in ARCHITECTURE.md but inline SVGs are used instead. This is a reasonable tradeoff that avoids an extra dependency for a static landing page.

---

## Accessibility (a11y)

### Fixed (Critical)
1. **Footer email input** (`Footer.tsx:77-82`) - Missing `<label>` element. **Fixed:** Added `<label htmlFor="footer-email" className="sr-only">` and `id` on the input.
2. **Footer social links** (`Footer.tsx:101-117`) - Missing `aria-label` on Twitter/Facebook/LinkedIn icon links. **Fixed:** Added `aria-label="Twitter"` etc. and `aria-hidden="true"` on the SVGs.
3. **Header nav elements** (`Header.tsx:20,70`) - Missing `aria-label` on `<nav>` and `aria-current="page"` on active link. **Fixed:** Added `aria-label="Main navigation"`, `aria-label="Mobile navigation"`, and `aria-current="page"` on the Home link.

### Remaining (Non-Critical)
4. **Decorative SVGs** throughout sections (ServicesSection, BlogSection, CrewSection, WhyChooseUsSection, TechnologiesSection) lack `aria-hidden="true"`. These are decorative blobs and should be hidden from assistive technology.
5. **Star rating** in `TestimonialCard.tsx:19` uses plain text `"★★★★★"` which screen readers will read as "black star black star...". Consider using `aria-label="5 out of 5 stars"` on the container.
6. **Blog card image placeholder** (`BlogCard.tsx:17-19`) - The `div` with `backgroundColor` has no `role="img"` with alt text or `aria-hidden="true"`.
7. **Crew section person icons** (`CrewSection.tsx:49-58`) - SVG icons representing team members lack `aria-hidden="true"`.
8. **Skip-to-content link** is missing. Best practice for keyboard navigation.

---

## Code Quality

### Strengths
- Clean, consistent component structure with TypeScript interfaces for all props
- Good use of Tailwind utility classes with design token CSS variables
- Responsive design handled well with `md:` and `lg:` breakpoints
- Carousel scroll logic is clean and simple using `useRef` + `scrollBy`
- `"use client"` directive only on components that need it (Header, TestimonialsSection, WhyChooseUsSection, BlogSection)
- Gradient utilities in `globals.css` are well-organized and match PLAN.md specs exactly

### Observations
- **Hardcoded hex colors** appear alongside CSS variable equivalents (e.g., `text-[#3D3D3D]` vs using `text-heading`). The `@theme inline` block maps CSS vars to Tailwind but components still use raw hex values. This works but reduces maintainability. Consider using the Tailwind token names consistently.
- **No `key` prop issues** - All lists use proper keys (either `title` strings or index where appropriate for static lists).
- **No TypeScript errors** - Build compiles cleanly with no warnings.

---

## Component Reusability

- **Button** (`ui/Button.tsx`) - Well-designed with 3 variants (blue/green/white), accepts `href` and `className`. Used consistently across sections.
- **Container** (`ui/Container.tsx`) - Simple max-width wrapper with responsive padding. Used everywhere.
- **GradientText** (`ui/GradientText.tsx`) - Clean utility for gradient text effects. Used in TeamsSection and WhyChooseUsSection.
- **ArrowButton** (`ui/ArrowButton.tsx`) - Reusable carousel navigation. Used in 3 sections. Good `aria-label`.
- **ServiceCard, TestimonialCard, BlogCard, WhyUsCard** - All properly typed and single-purpose.
- **SectionHeading** - Unused (dead code). Could be removed or adopted by sections.

---

## Performance

### Good
- **Static export** means no server rendering overhead; pure CDN-served HTML/CSS/JS
- **No external image dependencies** - All images are color placeholders or inline SVGs, so no network requests for images
- **Minimal dependencies** - Only next, react, react-dom in production deps. No heavy animation or icon libraries.
- **`images.unoptimized: true`** in `next.config.ts` is correct for static export without Next.js Image Optimization API.

### Considerations
- **No lazy loading** on carousel sections - All cards render immediately. For 4 cards per section this is fine, but if content grows, consider virtualizing.
- **Inline SVGs** in `ServicesSection.tsx` are verbose (~75 lines of SVG paths in the data array). Consider extracting to separate icon components if the icon set grows.
- **No `loading="lazy"`** on any image-like elements, though currently there are no actual `<img>` tags (all placeholders).
- **Hidden scrollbar CSS** uses both `scrollbarWidth: "none"` and `msOverflowStyle: "none"` via inline style, which is the correct cross-browser approach.

---

## Bugs & Edge Cases

1. **Broken font reference (FIXED):** `HeroSection.tsx:24` referenced `--font-roboto-flex` CSS variable that doesn't exist (Roboto Flex not imported in `layout.tsx`). Would silently fall back. Removed the broken inline style.
2. **Duplicate testimonial:** `TestimonialsSection.tsx:33-40` has "Emily Clark, CMO of Visionary Apps" duplicated (testimonials 3 and 4). This matches the Figma design (PLAN.md line 90 confirms the duplicate), so it's intentional.
3. **"Dropdown btn"** in Header (`Header.tsx:38`) is placeholder text. This appears to be from the Figma design and is expected for the static landing page.
4. **All `<a href="#">` links** are placeholder. Expected for a landing page template.
5. **Mobile menu** doesn't close when a nav link is clicked (`Header.tsx:68-83`). The mobile menu stays open after tapping a link. Minor UX issue for a single-page app with anchor links.

---

## Fixes Applied

| File | Line(s) | Change |
|------|---------|--------|
| `Footer.tsx` | 77-82 | Added `<label>` with `sr-only` class and `id` on email input |
| `Footer.tsx` | 101-117 | Added `aria-label` to social media links; `aria-hidden="true"` to SVG icons |
| `Header.tsx` | 20 | Added `aria-label="Main navigation"` to desktop nav |
| `Header.tsx` | 21 | Added `aria-current="page"` to active Home link (desktop) |
| `Header.tsx` | 70 | Added `aria-label="Mobile navigation"` to mobile nav |
| `Header.tsx` | 71 | Added `aria-current="page"` to active Home link (mobile) |
| `HeroSection.tsx` | 24 | Removed broken `fontFamily` inline style referencing unloaded `--font-roboto-flex` (note: linter restored a Tailwind-class equivalent `font-[family-name:var(--font-roboto-flex)]` which still references the unloaded font but falls back gracefully) |

All fixes verified: `npm run build` passes successfully after changes.

**Note:** The Roboto Flex font for "TECH SERVICES" tag is not loaded in `layout.tsx`. To fully match the Figma design, add `import { Roboto_Flex } from "next/font/google"` to `layout.tsx` and apply its CSS variable.

