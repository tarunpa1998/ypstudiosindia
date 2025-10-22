# YP Studios - Wedding Photography Website Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based Design inspired by premium photography portfolios (Format, Behance) combined with luxury brand aesthetics (elegant, minimal, photography-first)

**Core Principles:**
- Photography as hero: Images drive the entire experience
- Emotional connection: Create intimate, romantic atmosphere celebrating love stories
- Cultural richness: Incorporate subtle Indian wedding aesthetics without overwhelming
- Timeless elegance: Avoid trendy elements that age quickly

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Background: 0 0% 98% (soft warm white)
- Surface: 0 0% 100% (pure white for cards)
- Primary Text: 20 15% 15% (warm near-black)
- Secondary Text: 20 8% 40% (muted warm gray)
- Primary Brand: 345 65% 55% (romantic rose/burgundy for accents)
- Border: 20 10% 90% (subtle warm borders)

**Dark Mode:**
- Background: 20 20% 8% (deep charcoal with warm undertone)
- Surface: 20 15% 12% (elevated warm dark)
- Primary Text: 30 5% 95% (warm off-white)
- Secondary Text: 30 5% 65% (muted warm gray)
- Primary Brand: 345 60% 60% (slightly lighter rose for dark backgrounds)
- Border: 20 10% 20% (subtle warm borders)

**Accent Colors:**
- Gold Highlight: 40 85% 65% (for premium details, use sparingly on badges/awards)
- Success: 145 50% 50% (for form validation)

### B. Typography

**Font Families:**
- Headings: 'Playfair Display' (serif, elegant, romantic) via Google Fonts
- Body: 'Inter' (clean, highly readable sans-serif) via Google Fonts
- Accent: 'Cormorant Garamond' (for couple names, special callouts)

**Type Scale:**
- Hero Heading: text-6xl md:text-7xl lg:text-8xl, font-light tracking-tight
- Page Heading: text-4xl md:text-5xl, font-light
- Section Heading: text-3xl md:text-4xl, font-normal
- Card Title: text-xl md:text-2xl, font-medium
- Body Large: text-lg, font-normal
- Body: text-base, font-normal
- Small: text-sm, font-normal

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 8, 12, 16, 20, 24, 32
- Micro spacing: p-2, gap-2
- Component spacing: p-4, p-8, gap-4
- Section spacing: py-16 md:py-24 lg:py-32
- Container padding: px-4 md:px-8 lg:px-12

**Grid System:**
- Container: max-w-7xl mx-auto
- Portfolio Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Masonry: Use CSS columns or library with gap-4 md:gap-6
- Feature Grid: grid-cols-1 md:grid-cols-2 gap-8 md:gap-12

### D. Component Library

**Navigation:**
- Transparent overlay navbar on hero, solid background on scroll
- Centered logo with navigation links flanking
- Theme toggle (sun/moon icon) on right
- Mobile: Hamburger menu with slide-in drawer
- Sticky on scroll with subtle backdrop blur effect

**Buttons:**
- Primary: Filled rose/burgundy with white text, rounded-full, px-8 py-3
- Secondary: Outline with rose border, transparent background with backdrop-blur when on images
- Ghost: Text-only with hover underline for subtle CTAs
- All buttons: Smooth hover transitions (scale, opacity changes)

**Cards:**
- Portfolio Cards: Minimal borders, hover lift effect (shadow + translate-y), overflow-hidden for image zoom on hover
- Team Cards: Circular images, centered text, subtle background
- Testimonial Cards: Italic quote, client photo, soft shadow

**Forms:**
- Floating labels or top-aligned labels
- Rounded inputs (rounded-lg) with focus ring in brand color
- Generous padding: py-3 px-4
- Dark mode: Match background with subtle borders

**Image Treatment:**
- Aspect ratios: 3:4 portrait, 4:3 landscape, 1:1 square
- Hover effects: Subtle zoom (scale-105) with overflow-hidden
- Loading: Blur placeholder transitions
- Overlays: Dark gradient overlays (from-black/50 to-transparent) for text readability

**Chatbot:**
- Floating button: bottom-8 right-8, rounded-full, rose background with white icon
- Expanded window: 384px wide, 500px tall, rounded-2xl, shadow-2xl
- Messages: Speech bubble style alternating left/right
- Predefined questions as clickable pills

### E. Animations

**Page Transitions:**
- Fade in on route change (opacity 0 to 1, 300ms)
- No slide/complex transitions between pages

**Scroll Animations (Framer Motion):**
- Fade up on scroll: Images and text sections fade in with slight upward motion
- Stagger children: Portfolio grid items animate in sequence (50ms delay each)
- Parallax: Hero video/background moves slower than foreground (use sparingly)

**Micro-interactions:**
- Button hover: Slight scale (scale-105), brightness increase
- Image hover: Zoom effect (scale-110 within overflow-hidden container)
- Navigation: Underline expand from center on hover
- Form focus: Border color transition, subtle shadow

**Video:**
- Auto-play, muted, loop on hero
- Slow fade-in on page load
- Play/pause control on mobile for data savings

---

## Page-Specific Guidelines

### Home Page

**Hero Section:**
- Full viewport height (min-h-screen)
- Background: Auto-play wedding video (cinematic moments, soft focus)
- Overlay: Dark gradient (from-black/60 via-black/40 to-transparent)
- Content: Centered, "YP Studios" in large Playfair Display, tagline beneath in Inter, CTA button below
- Scroll indicator: Animated down arrow at bottom

**Introduction Section:**
- py-24, centered text block with max-w-3xl
- Large serif heading, body text explaining studio philosophy
- 2-column grid: Left text, right featured image with rounded corners

**Featured Work:**
- Heading + view all link
- 3-column grid on desktop, masonry-style with varying heights
- Couple names overlay on hover with dark gradient
- Click to view full portfolio

**Testimonials:**
- Carousel or 3-column grid
- Circular client photos, italic quotes, star ratings
- Soft background cards with subtle shadows

**Call-to-Action Section:**
- Full-width, contrasting background (rose/burgundy in light, deeper rose in dark)
- Centered heading + description + button
- py-20 spacing

### Portfolio Page

**Page Header:**
- Large centered heading, subtext explaining viewing options
- Three style toggle buttons (pill-style, active state highlighted)

**Style 1 - Couple Focused:**
- Grid of portfolio covers (3-4 columns)
- Each card: Featured image, couple names in Cormorant overlay, wedding date
- Hover: Lift + overlay darkens, "View Portfolio" appears
- Click: Opens lightbox carousel or navigates to couple's page

**Style 2 - Masonry Grid:**
- Pinterest-style masonry layout
- All images, no text overlays
- Click: Opens lightbox with navigation arrows
- Image counter in lightbox

**Style 3 - Bride/Groom Sections:**
- Tab navigation at top (Bride | Groom)
- Content transitions smoothly
- Grid layout similar to Style 2 within each tab

### About Page

**Studio Story:**
- Two-column layout: Large text on left, studio photo on right
- Fade-in animations as user scrolls
- Pull quotes highlighted in rose color

**Team Section:**
- Grid of team members (2-3 columns)
- Circular photos with name, role beneath
- Short bio appears on hover or click
- Use stagger animations for entrance

**Awards/Recognition:**
- Horizontal logo strip or grid
- Subtle grayscale with color on hover

### Contact Page

**Split Layout:**
- Left: Contact form (name, email, phone, message, wedding date picker)
- Right: Map (interactive, branded pin) with address, phone (click-to-call), email, WhatsApp button, operating hours

**Form Design:**
- Single column, generous spacing
- Submit button: Full-width or centered, primary style
- Success message: Inline, green checkmark with text

**Social Links:**
- Instagram, Facebook icons below form
- Hover: Color fill transition

---

## Images

**Hero Video:** Cinematic 1080p+ wedding footage showing intimate moments - couple walking, candid laughs, detail shots of décor, soft-focus dancing. Duration: 15-30 seconds loop.

**Home Featured Work:** 6-8 high-quality wedding images showcasing variety - ceremony, reception, portraits, details. Mix of portraits and candid moments.

**Portfolio Covers:** Hero image from each couple's wedding - typically a romantic portrait or iconic moment.

**About Studio Photo:** Interior shot of studio space or team at work, professional and warm.

**Team Photos:** Professional headshots or candid working shots, circular crop.

**Testimonial Photos:** Client couples' headshots or wedding photos (with permission).

All images should have warm color grading, soft contrast, and romantic aesthetic consistent with wedding photography. Use placeholder images from Unsplash (wedding photography) during development.