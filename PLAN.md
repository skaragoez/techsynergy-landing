# Nearshore.io Landing Page - Project Plan

## Overview

A single-page landing page for "Nearshore.io" (also referred to as "TechSynergy"), a nearshore tech services company. The design is 1440px wide and approximately 8010px tall, containing 10 distinct sections. The page uses a clean, modern, professional design with rounded cards and a blue/green color palette.

---

## Page Sections (Top to Bottom)

### 1. Navbar (y:0, h:98)
- **Node ID:** `1:385`
- **Layout:** Horizontal flex, centered, full-width (1440px), padding 10px
- **Contents:**
  - Logo image (45.5x47px) — company logo (screenshot image)
  - Navigation pill (633x49px, `bg-[#f7f7fd]`, `rounded-[50px]`)
    - Links: **Home** (active, blue `#3056D3`, semibold), **About us**, **Services**, **Contact Us** (all `#3D3D3D`, medium)
    - Horizontal gap between links: 74px
  - Right side controls:
    - Dropdown button (white bg, "Dropdown btn" text with caret icon)
    - CTA button: "Schedule a Call" (`bg-[#3171DE]`, white text, `rounded-[50px]`, px-25 py-18)

### 2. Hero Section (y:124, h:752)
- **Node ID:** `1:399`
- **Layout:** Two-part — left text content with a gradient overlay fading to transparent over a background image
- **Background:** Hero image (office/team photo, `1:138`, 1102x679px) positioned at the right side, with a white-to-transparent gradient overlay from left to right
  - Gradient: `linear-gradient(90deg, #FFF 0%, #FFF 33%, rgba(255,255,255,0.738) 54%, rgba(255,255,255,0) 81%)`
- **Text Content (left side, px:60, py:135):**
  - Tag line: "TECH SERVICES" — gold/yellow color (`#F3BC4C`), font Roboto Flex SemiBold, 20px, tracking 2px, uppercase
  - Main heading: "TechSynergy: Innovate, Create, Elevate" — Epilogue Medium, 64px, line-height 80px, color `#3D3D3D`, max-width 490px
  - Subtitle: "Unlocking Possibilities, One Code at a Time" — Epilogue Medium, 20px, color `#525252`
  - CTA button: "See projects" — green (`bg-[#66B066]`), white text, `rounded-[50px]`, px-34 py-18

### 3. Multidisciplinary Teams Section (y:804, h:520)
- **Node ID:** `1:488`
- **Layout:** Centered column with title and a wide card
- **Title:** "We have multidisciplinary teams to meet any **challenge.**" — Epilogue Medium, 32px, `#3D3D3D` with the word "challenge." using a blue gradient (`#3171DE` to `#704AF2`)
- **Card (1344x270px):** white bg, `rounded-[35.386px]`, shadow `0px 5.662px 14.154px rgba(0,0,0,0.13)`
  - 3 columns with icons + title + description:
    1. **Front-end** — monitor icon, description about frontend devs
    2. **Back-end** — simcard icon, description about backend devs
    3. **Data Analysts** — driver icon, description about data team
  - Gap between columns: 105px

### 4. Services Section (y:1324, h:1135)
- **Node ID:** `1:335`
- **Layout:** Title row with decorative vector + 2 rows of 3 cards
- **Title:** "Empowering Your Digital Vision: Our Comprehensive Tech Services." — Epilogue Medium, 40px, `#3D3D3D`, line-height 60px
  - Small decorative green/yellow vector blob to the left of the title
- **Cards** (385x321px each, white bg, `rounded-[35.386px]`, shadow):
  - **Row 1** (gap: 52px):
    1. **Custom Software Development** — document-code icon
    2. **QA and Testing** — settings icon
    3. **AI and Data Science** — data icon
  - **Row 2** (gap: 52px):
    4. **UX/UI Design** — brush icon
    5. **Mobile App Development** — mobile icon
    6. **Platform and Infrastructure** — shapes icon
  - Each card has: icon (50x50, top-left ~28px), title (Epilogue Medium 28px), description (Epilogue Regular 16px, `#525252`)
  - Some descriptions contain underlined links

### 5. Technologies / Trusted By Section (y:2556, h:509)
- **Node ID:** `1:304`
- **Layout:** `bg-[#F7F7FD]`, `rounded-[35.386px]`, centered content
- **Title:** "Trusted by Leading Organizations" — Epilogue Medium, 40px
- **Subtitle:** "Our 4,000+ team has expertise in almost every programming language." — Epilogue Medium, 20px, `#525252`
- **Logo Strip:** Horizontal row of company logos — Samsung, Microsoft, Google, a vector logo, LG, Sony
  - This appears to be a scrolling/static logo banner (node `1:313`, 1344x175px)
- **CTA:** "Our full repertoire" button — `bg-[#3171DE]`, white text, `rounded-[50px]`, 214px wide
- **Decorative:** Small rotated vector blob top-left

### 6. Testimonials Section (y:3162, h:1151)
- **Node ID:** `1:225`
- **Layout:** Two-part — left side has a large decorative image/blob, right side has heading text; below is a horizontal scrollable card row
- **Right-side text:**
  - "We've stopped counting. Over 500 brands count on us." — Epilogue Medium, 40px, line-height 54px
  - "Our 4,000+ team has expertise in almost every programming language." — Epilogue Medium, 20px, `#525252`
- **Left-side visual:** Large decorative shape/intersect graphic with colored vector blobs
- **Testimonial Cards** (4 cards, ~395px wide, 527px tall):
  - White bg, border `#F0F0F6`, `rounded-[21.655px]`, shadow
  - Star rating (5 stars emoji row)
  - Quote title (DM Sans Bold, 24px, `#1E1B39`)
  - Quote text (DM Sans Regular, ~17px, `#6E6C83`)
  - Divider line
  - Company logo + reviewer name + title
  - **People:**
    1. Mary Johnson, CEO of TechCraft Solutions (Loom logo)
    2. Mark Williams, COO of InnovateNow Inc (custom logo)
    3. Emily Clark, CMO of Visionary Apps (Dovetail logo)
    4. Emily Clark, CMO of Visionary Apps (duplicate, Dovetail logo)
- **Navigation:** Left/right arrow buttons (65x65px circles, `bg-[#F7F7FD]`)

### 7. Why Choose Us Section (y:4328, h:640)
- **Node ID:** `1:194`
- **Layout:** `bg-[#F7F7FD]`, `rounded-[35.386px]`, centered, py-70
- **Title:** "Choose Us: Your Path to Innovation and **Success**" — Epilogue Medium, 40px; "Success" uses blue gradient text (`#3171DE` to `#4AC0F2`)
- **Cards Row** (4 cards, 385px wide, 229px tall, gap: 38px):
  1. **Expertise Across the Tech Spectrum** — white bg
  2. **Proven Track Record of Success** — green-to-yellow gradient bg (`#62AE6E` to `#EDE14F`), white text
  3. **Collaborative Approach, Transparent Communication** — white bg
  4. **Tailored Solutions for Your Unique Needs** — blue gradient bg (`#3171DE` to `#4AC0F2`), white text
  - Cards: `rounded-[35.386px]`, shadow
- **Navigation:** Left/right arrow buttons (65x65px, white circles)
- **Decorative:** Two small vector blobs (top-right, bottom-left)

### 8. Blog / Insights Section (y:5090, h:906)
- **Node ID:** `1:440`
- **Layout:** Left-aligned header, horizontal scrollable card row
- **Title:** "Our lastest Insights" — Epilogue Medium, 40px, with decorative vector blob to left
- **Blog Cards** (4 cards, 535px wide, white bg, `rounded-[30px]`, p-32):
  - Image thumbnail (full-width, 236px tall, `rounded-[15px]`)
  - Title (Epilogue Medium, 24px)
  - Description (Epilogue Regular, 16px, `#525252`)
  - Author line with small decorative icon + "Author: [Name]" (Epilogue Medium, ~15px)
  - **Articles:**
    1. "The Power of UI/UX: Creating Engaging Digital Experiences" — Emily Carter
    2. "Agile Development: The Key to Flexibility" — Alex Turner
    3. "Mobile App Development Trends to Watch in 2023" — Sarah Mitchell
    4. "E-Commerce Evolution: Strategies for Building a Successful Online Store" — Michael Anderson
- **Navigation:** Left/right arrow buttons (65x65px, `bg-[#F7F7FD]`)

### 9. Team / Crew Section (y:5996, h:703)
- **Node ID:** `1:407`
- **Layout:** Centered, with circular profile images in a row
- **Profile Circles** (209x209px each, `rounded-full`, shadow, overlapping by ~30px):
  1. Software Developers
  2. QA Engineers
  3. UX Designers
  4. Data Scientists
  5. Project Managers
- Each has a label below (Epilogue Medium, 24px)
- **Title:** "Let's Form Your Crew." — Epilogue Medium, 40px, centered
- **CTA:** "Schedule a Call" — `bg-[#3171DE]`, white text, `rounded-[50px]`
- **Decorative:** Two vector blobs flanking the profile row

### 10. Call to Action Section (y:6610, h:964)
- **Node ID:** `1:431`
- **Layout:** Large rounded card with blue gradient background, centered text
- **Card:** 1344x632px, `rounded-[35.386px]`, opacity 80%, gradient: `linear-gradient(196deg, #3171DE 19%, #4AC0F2 106%)`
- **Heading:** "Ready to Transform Your Vision into Reality? Let's Get Started!" — Epilogue SemiBold, 48px, white, centered, line-height 68px
- **CTA:** "Schedule a Call" — white bg, text `#5E5DEF`, `rounded-[50px]`

### 11. Footer (y:7693, h:600)
- **Node ID:** `1:140`
- **Layout:** White background, multi-column layout
- **Logo:** Company logo (45.5x47px)
- **Columns:**
  - **Product:** Employee database, Payroll, Absences, Time tracking, Shift planner, Recruiting
  - **Information:** FAQ, Blog, Support
  - **Company:** About us, Careers, Contact us, Lift Media
  - **Subscribe:** Rounded box (`bg-[rgba(32,60,134,0.05)]`, `rounded-[30px]`) with email input field and description text
- **Bottom bar:**
  - Divider line (1px, `#0A142F` at 6% opacity)
  - Links: Terms, Privacy, Cookies
  - Social icons: Twitter, Facebook, LinkedIn (circular icon buttons)

---

## Design System

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| White | `#FFFFFF` | Backgrounds, button text |
| Dark Navy | `#0A142F` | Footer text |
| Principal Blue | `#3171DE` | Primary buttons, active nav, CTA |
| Light Blue | `#4AC0F2` | Gradient endpoint |
| Green | `#66B066` | Hero CTA button |
| Gold/Yellow | `#F3BC4C` | "TECH SERVICES" tag |
| Black/90% | `#212121` | Some headings |
| Black/70% | `#3D3D3D` | Main headings, card titles |
| Black/60% | `#525252` | Body text, descriptions |
| Blue Active | `#3056D3` | Active nav link |
| Purple | `#704AF2` | Gradient text accent |
| Purple CTA | `#5E5DEF` | CTA section button text |
| Light BG | `#F7F7FD` | Section backgrounds, nav pill |
| Neutral 800 | `#1E1B39` | Testimonial card titles |
| Neutral 600 | `#6E6C83` | Testimonial card body |
| Neutral 400 | `#DEDEE9` | Borders |
| Neutral 300 | `#F0F0F6` | Card borders |
| Gray/90 | `#424242` | Dropdown text |

### Gradients
| Name | Value |
|------|-------|
| Blue Gradient (text) | `linear-gradient(to bottom, #3171DE, #4AC0F2)` |
| Blue-Purple Gradient (text) | `linear-gradient(to bottom, #3171DE, #704AF2)` |
| Green-Yellow Card | `linear-gradient(218deg, #62AE6E 28%, #EDE14F 162%)` |
| Blue Card | `linear-gradient(211deg, #3171DE 25%, #4AC0F2 136%)` |
| CTA Section | `linear-gradient(196deg, #3171DE 19%, #4AC0F2 106%)` |
| Hero Overlay | `linear-gradient(90deg, #FFF 0%, #FFF 33%, rgba(255,255,255,0.74) 54%, transparent 81%)` |

### Typography
| Font | Weight | Sizes Used |
|------|--------|------------|
| **Epilogue** | Medium (500) | 64px (hero), 48px (CTA), 40px (section titles), 32px (subtitle), 28px (card titles), 24px (blog/testimonial titles), 20px (subtitles), 16px (nav/body/buttons) |
| **Epilogue** | SemiBold (600) | 48px (CTA heading), 20px (tag), 16px (active nav) |
| **Epilogue** | Regular (400) | 16px (body text), 14px (footer small text), 12px (footer description) |
| **DM Sans** | Bold (700) | 26px (stars), 24px (testimonial title), 20px (reviewer name), 14px (reviewer subtitle) |
| **DM Sans** | Regular (400) | 17px (testimonial body) |
| **Roboto Flex** | SemiBold (600) | 20px ("TECH SERVICES" tag) |
| **Inter** | Regular (400) | 14px (dropdown button) |

### Spacing & Layout
- **Page width:** 1440px (desktop)
- **Content max-width:** ~1344px (with ~48px horizontal padding)
- **Border radius:** `35.386px` (large cards/sections), `30px` (subscribe box, blog cards), `50px` (buttons, nav pill), `21.655px` (testimonial cards), `15px` (blog images), `100px` (arrow buttons)
- **Card shadow:** `0px 5.662px 14.154px rgba(0,0,0,0.13)` (main), `0px 2.887px 8.662px rgba(13,10,44,0.06)` (testimonials)
- **Common gaps:** 38px (cards), 48px (between card rows), 52px (service cards), 79px (section internal), 105px (team columns)

### Icons
All icons from the **Vuesax** icon library (linear style):
- `document-code` — Custom Software Development
- `setting-5` (outline) — QA and Testing
- `data` — AI and Data Science
- `brush` — UX/UI Design
- `mobile` — Mobile App Development
- `shapes` — Platform and Infrastructure
- `monitor` — Front-end
- `simcard` — Back-end
- `driver` — Data Analysts
- `arrow-left` / `arrow-right` — Carousel navigation

### Imagery
- **Hero image:** Office/team collaboration photo (pexels-canva-studio-3153201)
- **Logo:** Company logo (small, ~45x47px)
- **Team photos:** 5 circular profile images (209x209px) for the crew section
- **Blog thumbnails:** 4 article images (471x236px)
- **Company logos:** Samsung, Microsoft, Google, LG, Sony in the trusted-by strip
- **Testimonial logos:** Loom, custom logo, Dovetail
- **Decorative elements:** Multiple rotated vector blobs (green/yellow/blue zigzag shapes) scattered across sections as visual accents

---

## UI Components Needed

1. **Navbar** — Logo + nav pill with links + dropdown + CTA button
2. **Hero Section** — Image with gradient overlay + text + CTA
3. **Team Card** (wide) — Icon columns with title and description
4. **Service Card** — Icon + title + description (385x321px)
5. **Logo Strip** — Horizontal row of company logos
6. **Testimonial Card** — Stars + quote + divider + reviewer info
7. **Why Us Card** — Title + description, supports gradient bg variants
8. **Blog Card** — Image + title + description + author
9. **Crew Circle** — Circular profile image + label
10. **CTA Banner** — Large gradient card with heading + button
11. **Footer** — Multi-column links + subscribe box + social icons
12. **Arrow Button** — Circular navigation button (left/right)
13. **Primary Button** — Rounded pill button (blue, green, or white variants)
14. **Gradient Text** — Text with CSS gradient clip for accent words
15. **Decorative Vector** — Rotated zigzag/blob SVG elements

---

## Responsive Considerations

The Figma design is **desktop-only (1440px)**. Responsive adaptations needed:
- **Mobile (< 768px):** Stack all card grids to single column, hamburger menu for nav, hero text full-width, reduce font sizes, stack footer columns
- **Tablet (768-1024px):** 2-column card grids, reduce padding, potentially keep horizontal nav
- **Carousel sections** (testimonials, blog, why-us) should adapt to show fewer cards or become swipeable on mobile
- Logo strip should scroll horizontally or wrap on smaller screens
- Crew circles should wrap to 2-3 per row on tablet, stack on mobile

---

## Animations & Interactions (Suggested)

The Figma design is static, but these interactions would be appropriate:
- Smooth scroll navigation for nav links
- Card hover effects (subtle lift/shadow increase)
- Carousel left/right arrows for testimonials, blog, and why-us sections
- Logo strip could have a subtle infinite scroll animation
- Fade-in on scroll for section entries
- Button hover state (slight color shift or scale)

---

## Asset List

### Images to Download (from Figma asset URLs)
1. Hero background photo (pexels-canva-studio)
2. Company logo (screenshot-2023-08-07)
3. 5 crew member photos (organization, organization1-4)
4. 4 blog article thumbnails (rectangle3-6)
5. Company logos strip (frame3263 — or individual: Samsung, Microsoft, Google, LG, Sony)
6. Testimonial company logos (Loom, Imagotipo/custom, Dovetail)
7. All Vuesax icons (document-code, setting-5, data, brush, mobile, shapes, monitor, simcard, driver, arrow-left, arrow-right)
8. Decorative vector blobs (multiple vector SVGs)
9. Social media icons (Twitter, Facebook, LinkedIn shapes)
10. Intersect/decorative shapes for testimonials section

---

## Implementation Priority

1. **Navbar** — Fixed/sticky at top
2. **Hero Section** — First impression, most important
3. **Teams Card Section** — Below hero
4. **Services Section** — 6 service cards in 2 rows
5. **Technologies Section** — Logo strip
6. **Testimonials Section** — Scrollable cards
7. **Why Choose Us Section** — 4 cards with mixed styling
8. **Blog Section** — 4 article cards
9. **Crew Section** — Profile circles + CTA
10. **CTA Section** — Gradient banner
11. **Footer** — Multi-column layout
