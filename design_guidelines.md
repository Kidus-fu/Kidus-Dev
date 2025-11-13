# Design Guidelines: Kidus Surafel Portfolio

## Design Approach
**Reference-Based**: Drawing inspiration from modern developer portfolios (Linear, Vercel, Stripe careers pages) and creative agency websites, with emphasis on clean typography, generous whitespace, and purposeful animations.

## Core Design Principles
1. **Bold Typography**: Let the name and titles breathe with generous spacing
2. **Content Hierarchy**: Clear visual separation between sections
3. **Smooth Interactions**: Subtle, purposeful animations that enhance rather than distract
4. **Professional Minimalism**: Clean, modern aesthetic that showcases work, not design gimmicks

---

## Typography System

**Primary Font**: Inter or Poppins (Google Fonts)
**Secondary Font**: JetBrains Mono (for code/tech elements)

**Hierarchy**:
- Hero Name: text-6xl md:text-8xl, font-bold, tracking-tight
- Section Headers: text-4xl md:text-5xl, font-bold
- Subsections: text-2xl md:text-3xl, font-semibold
- Body Text: text-base md:text-lg, font-normal, leading-relaxed
- Labels/Meta: text-sm, font-medium, tracking-wide, uppercase

---

## Layout System

**Spacing Units**: Tailwind 4, 8, 12, 16, 24, 32 (p-4, mt-8, gap-12, etc.)

**Container Strategy**:
- Max-width: max-w-7xl for content sections
- Padding: px-6 md:px-12 lg:px-24
- Section spacing: py-16 md:py-24 lg:py-32

**Grid System**:
- Projects: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Skills: grid-cols-2 md:grid-cols-4 lg:grid-cols-6
- Testimonials: Single column carousel or grid-cols-1 md:grid-cols-2

---

## Component Specifications

### Navigation Bar
- **Layout**: Sticky top, full-width, backdrop-blur-md effect
- **Content**: Logo/name (left), nav links (center), dark mode toggle + CTA (right)
- **Mobile**: Hamburger menu with full-screen overlay navigation
- **Height**: h-16 md:h-20
- **Spacing**: px-6 md:px-12

### Hero Section
- **Layout**: Full viewport (min-h-screen), centered content
- **Image**: Large hero portrait/photo on right side (desktop), above content (mobile) - professional headshot or coding workspace photo, aspect-ratio-square md:aspect-auto
- **Structure**: 
  - Name: Massive, bold typography with gradient text effect
  - Subtitle: "Full-stack Web Developer | React, TypeScript, Django" below name
  - Bio snippet: One-liner about passion/expertise
  - CTA buttons: Two buttons side-by-side (Download CV, Contact Me) with blurred backgrounds when over image
- **Animation**: Stagger fade-in (name → subtitle → CTAs)

### About Me Section
- **Layout**: Two-column (desktop), stacked (mobile)
- **Left Column**: Text content (age, country, detailed bio)
- **Right Column**: Skills grid with icon cards
- **Skills Cards**: Icon + label, rounded containers, hover lift effect
- **Spacing**: gap-8 between columns, gap-4 for skill items

### Projects Section
- **Layout**: Masonry-style or equal-height card grid
- **Card Structure**:
  - Project image/thumbnail at top (aspect-ratio-video)
  - Title (text-xl, font-semibold)
  - Description (text-sm, 2-3 lines, opacity-80)
  - Tech stack pills (inline-flex, gap-2, flex-wrap)
  - Link button/icon (bottom-right or full-width)
- **Hover**: Subtle scale (scale-105), shadow elevation
- **Border**: Rounded-lg or rounded-xl

### Certifications Timeline
- **Layout**: Vertical timeline with alternating sides (desktop), single side (mobile)
- **Elements**: 
  - Central line with dot markers
  - Card for each cert (title, issuer, date, description)
  - Icons representing certification type
- **Spacing**: gap-12 between items

### Testimonials Section
- **Layout**: Horizontal carousel or 2-column grid
- **Card Structure**:
  - Quote text (text-lg, italic or not)
  - Client name + title (text-sm, font-medium)
  - Optional avatar/company logo
  - Star rating or decorative quotation marks
- **Cards**: Generous padding (p-8), rounded-xl

### AI Chat Assistant
- **Layout**: Fixed bottom-right corner (desktop), full-width bottom sheet (mobile)
- **Trigger**: Floating action button (rounded-full, large shadow)
- **Chat Window**: 
  - Max-height: 500px, width: 380px
  - Header with "AI Assistant" title and minimize button
  - Scrollable message area
  - Input field at bottom with send button
- **Message Bubbles**: Rounded, alternating alignment (user right, AI left)

### Learning Timeline
- **Layout**: Horizontal scroll (desktop) or vertical (mobile)
- **Items**: Cards showing milestone → skill/achievement → date
- **Visual**: Progress line connecting milestones
- **Interactive**: Click to expand details

### Footer
- **Layout**: Three sections (social links | navigation | copyright)
- **Content**: 
  - Social icons (GitHub, LinkedIn, Twitter, Email) - large, interactive
  - Quick links to sections
  - "Made with ♥ by Kidus Surafel" centered
- **Spacing**: py-12, divided by subtle borders or spacing

---

## Animation Guidelines (Framer Motion)

**Scroll Reveals**: 
- Initial: opacity: 0, y: 20
- Animate: opacity: 1, y: 0
- Stagger children by 0.1s

**Hover Effects**:
- Cards: scale: 1.02, shadow increase
- Buttons: scale: 0.98
- Icons: rotate or bounce

**Page Transitions**: Fade + slide for route changes

**Performance**: Use `whileInView` for scroll-triggered animations, add `once: true` to prevent repeated triggers

---

## Responsive Breakpoints
- Mobile: base (< 768px)
- Tablet: md (768px)
- Desktop: lg (1024px)
- Large: xl (1280px)

**Mobile Priorities**:
- Single column layouts
- Larger touch targets (min h-12)
- Full-width CTAs
- Collapsible navigation
- Reduced animation complexity

---

## Accessibility
- Focus states: ring-2 ring-offset-2
- Skip to content link
- ARIA labels for icon-only buttons
- Keyboard navigation for carousel/chat
- Sufficient contrast ratios in both themes

---

## Images

**Hero Image**: Professional headshot or developer workspace photo, positioned right side on desktop (40% width), full-width above content on mobile. Should convey professionalism and youth/energy. High quality, well-lit, modern aesthetic.

**Project Thumbnails**: Screenshot or mockup of each project, 16:9 aspect ratio, showing key interface or feature

**Certification Badges**: Official logos/icons for each certification provider

**Decorative Elements**: Subtle gradient orbs or geometric shapes in background (optional, minimal)