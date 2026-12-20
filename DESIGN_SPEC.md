# Design Specification — THE DIGITAL PLAYGROUND

> Creative Developer Portfolio for **Ashutosh Acharya**
> (Figma integration is unavailable in this environment; this document serves as the reusable design specification and token contract.)

## 1. Visual Direction
- **Concept:** *The Digital Playground* — a dark, cinematic, high-precision creative developer showcase.
- **Mood:** Obsidian space, electric violet/cyan/blue rim lighting, subtle frosted glass surfaces, crisp monospace metadata, expressive display typography.
- **Motion Philosophy:** Smooth, intentional spring/cubic-bezier choreography via Framer Motion (`reducedMotion="user"`). Ambient GPU-light Three.js hero scene on desktop; static/CSS-layered fallback on small screens, reduced motion, or WebGL unavailability.

## 2. Color Tokens (WCAG AA Checked on Dark Surfaces)
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--bg-void` | `#05050A` | Primary page background |
| `--bg-surface` | `#0B0B14` | Elevated sections / panels |
| `--bg-card` | `rgba(14, 15, 27, 0.72)` | Glassmorphic cards |
| `--border-subtle` | `rgba(255, 255, 255, 0.09)` | Default hairline borders |
| `--border-glow` | `rgba(139, 92, 246, 0.42)` | Hover / focus borders |
| `--text-primary` | `#F4F4F9` | Headings and primary copy |
| `--text-secondary` | `#B4B8CC` | Body copy (> 8:1 on void) |
| `--text-muted` | `#9196AD` | Captions, metadata (> 6:1 on void) |
| `--accent-violet` | `#8B5CF6` / `#A78BFA` | Primary accent, CTAs, active nav |
| `--accent-cyan` | `#22D3EE` | Secondary highlights, 3D rim light, code accents |
| `--accent-blue` | `#3B82F6` | Supporting gradient stops & ambient glow |
| `--accent-emerald` | `#34D399` | Live status / availability indicator |

## 3. Typography
- **Display / Headings:** `Space Grotesk` (500, 600, 700), tight negative tracking (`-0.04em` to `-0.03em`).
- **Body / UI:** `Inter` / `DM Sans` (400, 500, 600), comfortable `1.65` line-height, minimum `12px` labels, `16px` inputs on mobile.
- **Monospace / Meta:** `JetBrains Mono` (400, 500, 600) for eyebrow indices (`01 / ABOUT`), tech badges, and code details.

## 4. Layout & Responsive Grid
- **Max container:** `1200px` centered with responsive inline padding (`20px` mobile, `32px` tablet, `48px` desktop).
- **Breakpoints:**
  - Mobile: `<= 639px` (390px target — single column, bottom-friendly touch targets ≥ 44px, lightweight CSS visual hero fallback or compact canvas).
  - Tablet: `640px – 1023px` (768px target — 2-column grids where spacious, single-column project cards under 820px to avoid cramped previews).
  - Laptop: `1024px – 1366px` (full hero split layout with interactive 3D canvas).
  - Desktop: `>= 1440px` (generous whitespace, full parallax depth).

## 5. Core Components
- **Navbar:** Sticky frosted glass (`backdrop-blur-xl`), morphing pill/border on scroll, animated active-section pill via Framer Motion `layoutId`, accessible mobile drawer with Escape & outside-click close.
- **Hero:** Full-viewport cinematic composition with animated headline (*"Building Digital Experiences That Matter."*), rotating role badge, primary/secondary CTAs, social quick links, and lazy-loaded interactive React Three Fiber sculpture + particle field.
- **About:** Asymmetric editorial bio + bento highlight cards (degree track, expected graduation, focus, core practice).
- **Skills:** 5 interactive glass cards (Frontend Development, Programming Languages, Backend & Database, AI / ML, Tools & Technologies) with mouse-tracked radial glow and clean Lucide icons.
- **Projects:** Filter tabs with shared-element pill indicator + accessible search bar + interactive 3D-tilt project cards featuring polished live-preview frames, tech tags, verified live demo & GitHub links.
- **Experience & Education:** Illuminated vertical timeline with gradient spine connecting campus leadership (Technical Co-Lead, Android IoT Club) and B.Tech CSE (AI & ML) at GIET University.
- **Resume:** High-craft download card wired directly to `public/resume.pdf` (no fragile `HEAD` fetch failure) plus inline preview modal/tab option.
- **Contact:** Split layout — direct contact stack (Email with Copy button, LinkedIn, GitHub) + validated message composer that prepares a real `mailto:` dispatch (honestly labeled, no fake submission).
- **Footer:** Clean single-row / stacked footer with brand mark, quick nav, social links, copyright, and scroll-to-top button.

## 6. Accessibility & Performance Commitments
- Keyboard-visible focus rings everywhere (never `outline: none` without replacement).
- No `aria-live` spam on animated role text.
- Skip-to-content link, semantic landmarks, single `<h1>`, `>= 44×44px` interactive targets.
- `overflow-x: clip` prevents horizontal scrollbars from ambient glows.
- `HeroScene` code-split via `React.lazy` + `<Suspense>` + ErrorBoundary.
- Reduced-motion users get instant readable states and static 3D fallback.
