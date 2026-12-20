# Portfolio QA & Testing Audit Report (Updated After Controlled Fix Pass)

- **Live Website:** https://ashutosh-portfolio-bice-iota.vercel.app/
- **GitHub Repository:** https://github.com/Ashutosh2005-code/ashutosh-portfolio
- **E-Commerce Project:** https://e-commerce-web-site1.vercel.app/
- **Local Directory:** `E:\React projects\protfolio`
- **Audit / Fix Date:** 2026-12-20
- **Deployment State:** Fixes applied and verified **locally** — **awaiting user approval before committing, pushing, or deploying to Vercel**.

---

## 1. Executive Summary

Following the initial read-only audit (baseline score: **76 / 100**), a controlled improvement pass addressed all high-priority SEO, security-header, URL, authentic screenshot, and visual/mobile QA findings **without redesigning the portfolio or modifying unrelated files**.

All local validation checks passed cleanly against the production build served with the exact `vercel.json` HTTP security headers:
- **0** console errors
- **0** CSP violations
- **0** uncaught exceptions
- **0** failed asset/network requests
- **0** production npm vulnerabilities (`npm audit --omit=dev`)
- **0 px** horizontal overflow across all 6 tested viewports (`1440×900`, `1366×768`, `1024×768`, `768×1024`, `390×844`, `360×800`)
- **`44 px`** minimum mobile touch targets on footer links and contact email link

Once these changes are committed, pushed to `origin/main`, and redeployed on Vercel, the remaining live-site sync issue (`github.io` URL & missing headers/SEO files on production) will resolve automatically.

---

## 2. Issues Fixed in This Pass

| ID | Issue | Status | Fix Applied |
| --- | --- | :---: | --- |
| **H1** | Stale URLs (`github.io`) & `Live + Upgraded` badge | **Fixed locally** *(needs push/redeploy)* | Verified and retained updates in `src/data/portfolioData.js`, `index.html` (`canonical`, `og:url`), `README.md`, and `CONTENT_CHANGELOG.md`. Preserved GitHub repo URL and E-Commerce live URL untouched. |
| **H2** | Missing `og:image` & `twitter:image` | **Fixed locally** | Captured real `1200×630` hero screenshot with live 3D dual-ring sculpture into `public/og-image.png` (`264.5 kB`) and wired `og:image`, `og:image:alt`, and `twitter:image` in `index.html`. |
| **H3** | Missing `/robots.txt` & `/sitemap.xml` (`404`) | **Fixed locally** | Added valid `public/robots.txt` and `public/sitemap.xml` referencing `https://ashutosh-portfolio-bice-iota.vercel.app/`. |
| **H4** | Missing HTTP security headers | **Fixed locally** | Added `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` in `vercel.json` while keeping `/resume.pdf` and `/assets/*` rules intact. |
| **H5** | Fictional CSS mockup on E-Commerce card | **Fixed locally** | Captured genuine `1280×720` WebP screenshot of `https://e-commerce-web-site1.vercel.app/` (`NOVA.`) to `public/images/ecommerce-preview.webp` (`63.5 kB`) and wired lazy-loaded `<img>` with descriptive `alt` text in `ProjectCard.jsx` + `portfolioData.js`. |
| **M1** | Misaligned skill badge rows in `Skills.jsx` | **Fixed locally** | Removed `justify-between` from card containers and pinned only optional `PROJECT TOOLING:` row with `mt-auto`; bumped label to `12px` (`text-xs`). |
| **M2** | Orphan `"UI"` wrap in `HeroFallback.jsx` pill | **Fixed locally** | Added `whitespace-nowrap` and balanced padding so `"React · Frontend · Responsive UI"` stays cleanly on one line. |
| **M3** | Dangling trailing `\|` on `390px` mobile eyebrow | **Fixed locally** | Converted positioning eyebrow in `Hero.jsx` into flex-wrapped `<span>` segments with `hidden sm:inline` separators. |
| **M5** | Edge-on cyan 3D orbital ring in `FloatingObjects.jsx` | **Fixed locally** | Adjusted initial tilt (`rotation={[1.05, -0.45, 0.25]}`) and gentle sinusoidal sway so both rings remain clearly separated and readable. |
| **M6** | Small mobile footer/email tap targets | **Fixed locally** | Increased mobile footer links (`Footer.jsx`) and contact email link (`Contact.jsx`) to `min-h-[44px]` (`44px` verified on `390px` & `360px`). |
| **M7** | Unused Google Font weights | **Fixed locally** | Trimmed `DM Sans: 700` and `Space Grotesk: 500` from `index.html`. |
| **M8** | Decorative mockup micro-text exposed to SR | **Fixed locally** | Added `aria-hidden="true"` on the miniature portfolio preview and browser chrome bar; bumped `Note:` to `12px` (`text-xs`). |
| **L1** | Internal-sounding contact form disclaimer | **Fixed locally** | Simplified wording in `Contact.jsx` to read cleanly for recruiters. |
| **L2** | Silent `CanvasErrorBoundary.componentDidCatch()` | **Fixed locally** | Added `import.meta.env.DEV` `console.warn` logging for easier local debugging. |
| **L3** | Dim form placeholder color | **Fixed locally** | Brightened placeholder from `#7f859c` to `#949bb3` in `Contact.jsx`. |
| **L4** | Static index keys | **Fixed locally** | Replaced `key={index}`/`key={idx}` with stable keys in `FloatingObjects.jsx` and `About.jsx`. |

---

## 3. Files Changed / Added

**Modified:**
- `index.html` — canonical, `og:url`, `og:image`, `og:image:alt`, `twitter:image`, trimmed unused font weights
- `vercel.json` — full HTTP security headers including tested CSP
- `src/data/portfolioData.js` — Vercel live URL, `Live Project` status, cleared old note, real E-Commerce screenshot path & `alt`
- `src/components/ProjectCard.jsx` — real `<img>` preview support, `aria-hidden="true"` on decorative mockup/chrome, `text-xs` note
- `src/components/HeroFallback.jsx` — single-line `whitespace-nowrap` pill
- `src/components/Footer.jsx` — `>=44px` mobile footer link tap targets
- `src/components/CanvasErrorBoundary.jsx` — dev-only error logging
- `src/sections/Hero.jsx` — responsive eyebrow without dangling mobile `|`
- `src/sections/Skills.jsx` — aligned core badge rows, `mt-auto` tooling divider, `text-xs` label
- `src/sections/About.jsx` — stable paragraph keys
- `src/sections/Contact.jsx` — cleaner form copy, brighter placeholder, `>=44px` mobile email link
- `src/three/FloatingObjects.jsx` — improved cyan ring orientation/sway + stable satellite IDs
- `README.md` & `CONTENT_CHANGELOG.md` — canonical Vercel URL updates
- `PORTFOLIO_QA_REPORT.md` — this updated report

**Added:**
- `public/robots.txt`
- `public/sitemap.xml`
- `public/og-image.png` (`1200×630` real hero capture, `264.5 kB`)
- `public/images/ecommerce-preview.webp` (`1280×720` real `NOVA.` capture, `63.5 kB`)

---

## 4. Validation Results (Post-Fix Local Production Build)

### Production Build & Security Audit
- **`npm run build`:** Passed with zero errors (final rebuild includes `og-image.png`, `images/ecommerce-preview.webp`, `robots.txt`, `sitemap.xml`, `resume.pdf`, `favicon.svg` in `dist/`).
- **`npm audit --omit=dev`:** `{"info":0,"low":0,"moderate":0,"high":0,"critical":0,"total":0}`.

### CSP & Endpoint Verification (Local Server with Exact `vercel.json` Headers)
- `/` → `200 text/html; charset=utf-8` (CSP, HSTS, XCTO, XFO, RP, PP present)
- `/robots.txt` → `200 text/plain; charset=utf-8`
- `/sitemap.xml` → `200 application/xml; charset=utf-8`
- `/resume.pdf` → `200 application/pdf` (`inline; filename="Ashutosh_Acharya_Resume.pdf"`)
- `/favicon.svg` → `200 image/svg+xml`
- `/images/ecommerce-preview.webp` → `200 image/webp`
- **Resume modal iframe under CSP:** Passed (`true`, zero CSP violations)
- **E-Commerce screenshot rendered:** `complete: true`, `1280×720`, descriptive `alt` text verified
- **Console errors / CSP violations / JS exceptions / failed requests:** `0 / 0 / 0 / 0`

### Responsive Viewport Verification

| Viewport | Width × Height | Overflow | Mobile Footer Link Min H | Email Link H |
| --- | :---: | :---: | :---: | :---: |
| Desktop | `1440×900` | `0px` | `24px` (desktop pointer) | `32px` |
| Laptop | `1366×768` | `0px` | `24px` (desktop pointer) | `32px` |
| Small laptop | `1024×768` | `0px` | `24px` (desktop pointer) | `32px` |
| Tablet | `768×1024` | `0px` | `24px` | `32px` |
| Mobile | `390×844` | `0px` | **`44px`** | **`44px`** |
| Small mobile | `360×800` | `0px` | **`44px`** | **`44px`** |

### Visual Screenshot Verification
Visually inspected updated headless Chrome screenshots:
- **`public/og-image.png` & `fix-hero-3d-1440.png`:** Both violet and cyan 3D rings form a balanced dual-ring gyroscopic frame.
- **`fix-fallback-1440.png`:** Fallback pill sits cleanly on a single centered line.
- **`fix-skills-1440.png`:** Core skill badges align cleanly across both top cards; `PROJECT TOOLING:` sits neatly at bottom.
- **`fix-projects-1440.png`:** Genuine `NOVA.` E-Commerce screenshot displayed; both cards show `Live Project`.
- **`fix-mobile-390.png`:** No dangling `|`, crisp wrapping, clean spacing.

---

## 5. Remaining Issues & Manual Input Needed

1. **Deployment pending approval:** Until committed and pushed to `origin/main`, the live Vercel site still serves commit `2a0f0a4`.
2. **M4 — `THREE.Clock` deprecation warning (upstream library):** Emitted by current `@react-three/fiber` + `three` pairing (`THREE.Clock` → `THREE.Timer`); harmless and will resolve in a future upstream R3F release.
3. **Lighthouse CLI scores:** Not installed in this environment; run Chrome DevTools Lighthouse / PageSpeed Insights after deploying to record official Core Web Vitals (FCP/LCP/CLS/INP/TBT).
4. **Portfolio card preview:** E-Commerce now uses a genuine screenshot; the Personal Portfolio card still uses a clean miniature dark CSS preview (`aria-hidden="true"`). Optional future upgrade: replace it with a real `public/images/portfolio-preview.webp` too.
5. **E-Commerce project details & additional projects:** If you want to expand the E-Commerce card with specific implemented features visible in `NOVA.` (e.g., search bar, wishlist, cart, promo code `WELCOME10`), confirm which ones are functionally working in your source code before adding them to copy.
6. **LinkedIn check:** Automated HTTP returned `999` (anti-bot); verify manually in a browser.
7. **Resume PDF sync:** Reminder from `CONTENT_CHANGELOG.md` — add the Android IoT Club Technical Co-Lead role and exact dates to `resume.pdf` when ready.

---

## 6. Deployment Steps (After Your Approval)

```bash
git add .
git commit -m "Fix QA findings: real preview, SEO, security headers, and UI polish"
git push origin main
```

Vercel will automatically rebuild (`npm run build`) and deploy `dist/` with the new security headers, `robots.txt`, `sitemap.xml`, `og-image.png`, and genuine `NOVA.` screenshot.
