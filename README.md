# Ashutosh Acharya — Developer Portfolio

Personal developer portfolio positioning **Ashutosh Acharya** as a **React Developer | Frontend Developer | B.Tech CSE Student** seeking internship and entry-level software development opportunities.

## Repository

- **GitHub:** [github.com/Ashutosh2005-code/ashutosh-portfolio](https://github.com/Ashutosh2005-code/ashutosh-portfolio)
- **Previous Static Deployment (GitHub Pages):** [ashutosh2005-code.github.io/ashutosh-portfolio](https://ashutosh2005-code.github.io/ashutosh-portfolio/#projects)
- **Vercel URL (from earlier README):** [ashutosh-portfolio-bice-iota.vercel.app](https://ashutosh-portfolio-bice-iota.vercel.app/)

> **Deployment Note:** This `main` branch now contains the upgraded React + Vite + Tailwind CSS application. Make sure your hosting provider (Vercel or GitHub Pages via Vite Actions) builds with `npm run build` and serves the `dist/` directory.

## Overview

Originally built with HTML5, CSS3, and JavaScript, this portfolio has been upgraded into a responsive, data-driven React application featuring an interactive 3D hero scene, smooth Framer Motion transitions, structured project breakdowns, an inline resume PDF preview modal, and a validated contact composer.

## Main Features

- **Interactive Hero Section:** Lazy-loaded Three.js / React Three Fiber 3D geometry and particle field with mouse parallax and a lightweight CSS orbital fallback for mobile, reduced-motion, or WebGL fallback.
- **Glassmorphic Navigation:** Sticky navbar with scroll-based surface transformation, animated active-section indicator (`IntersectionObserver` + Framer Motion `layoutId`), and an accessible mobile drawer.
- **Recruiter-Ready Content Architecture:** Centralized profile, skills, projects, experience, and education data in `src/data/portfolioData.js`.
- **Technical Skills Clarity:** Organizes skills across Frontend Development, Programming & Core Concepts, Backend & Databases, and Tools & Platforms—explicitly separating resume-verified core skills from portfolio build tooling.
- **Projects Showcase:** Category filters, keyword search, interactive spotlight hover cards, structured project breakdowns (overview, purpose, features, implementation), live demo links, and GitHub links.
- **Experience & Education Timeline:** Presents verified campus leadership (`Technical Co-Lead, Android IoT Club`) and B.Tech CSE (AI & ML) education at GIET University, Odisha (`2024 – 2028`).
- **Resume Section:** Inline PDF preview modal and direct download served from `public/resume.pdf`.
- **Contact Section:** Direct email copy button, GitHub/LinkedIn links, and a validated message composer that opens a pre-filled `mailto:` draft (no fake backend submission).
- **Accessibility & Performance:** Skip link, semantic landmarks, keyboard-visible focus rings, `prefers-reduced-motion` support, `overflow-x: clip`, and vendor code-splitting.

## Technology Stack

- **Framework & Build:** React 19, Vite 8
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **3D Graphics:** Three.js, React Three Fiber, Drei
- **Icons:** Lucide React + inline SVG brand marks

## Project Folder Structure

```text
├── public/
│   ├── favicon.svg
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── CanvasErrorBoundary.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroFallback.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ResumeModal.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── SocialIcons.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useMediaQuery.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   └── Skills.jsx
│   ├── three/
│   │   ├── FloatingObjects.jsx
│   │   └── HeroScene.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── CONTENT_CHANGELOG.md
├── DESIGN_SPEC.md
├── index.html
├── package.json
├── package-lock.json
├── resume.pdf
├── vercel.json
└── vite.config.js
```

> The original static HTML/CSS/JS version is preserved locally in `legacy-backup/` (ignored by Git) and remains available in the repository's earlier Git commit history.

## Getting Started

### Prerequisites
- Node.js 20+ (tested on Node v22)
- npm 10+

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

## Deployment

### Vercel (Recommended)
1. Connect the GitHub repository (`Ashutosh2005-code/ashutosh-portfolio`) in Vercel.
2. Vercel auto-detects **Vite** (`npm run build`, output directory: `dist`).
3. `vercel.json` configures proper PDF headers for `/resume.pdf` and immutable caching for `/assets/*`.

### GitHub Pages (Optional)
If deploying via GitHub Pages instead of Vercel, configure a GitHub Actions workflow to run `npm ci && npm run build` and publish `dist/` (and set Vite's `base` option to `'/ashutosh-portfolio/'` if served from the project subpath).

## Contact

- **Email:** [soashutosh@gmail.com](mailto:soashutosh@gmail.com)
- **GitHub:** [Ashutosh2005-code](https://github.com/Ashutosh2005-code)
- **LinkedIn:** [ashutosh-acharya-997996246](https://www.linkedin.com/in/ashutosh-acharya-997996246)
