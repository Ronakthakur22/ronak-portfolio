# Ronak Thakur — Personal Developer Portfolio

A clean, structured, editorial developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and **React Router**.

Live site: **https://ronakthakur22.github.io/ronak-portfolio/**

---

## Features

- **Dark / Light Theme Switcher** (`localStorage`-persisted, zero-flash init script, shortcut `T`):
  - **Dark**: Obsidian Noir (`#030303`, `#f1eee8` ivory ink, `#ff8c59` copper accent)
  - **Light**: Warm Editorial Paper (`#f7f5f0`, `#111110` ink, `#c84b17` burnt copper accent)
- **Theme-Aware Halftone Portrait & Wave Canvas**: Renders `/public/profile.jpg` directly onto an HTML `<canvas>` as a monochrome halftone stipple portrait adapting live to dark and light themes.
- **Simple, Recruiter-Friendly Structure**:
  - Hero & Verified 3-Metric Proof Strip (`102+` LeetCode, `296/296` AI-NIDS C++, `289/292` HostelHub pytest)
  - `01 / About` — Concise background, degree, location (`Faridabad, India` / `JIIT Noida`), and target roles
  - `02 / Selected Work` — Flagship **AI-NIDS** (real dashboard screenshot), **HostelHub AI Secure**, and **Smart Banking System**, each linking to a dedicated case-study page (`/projects/:slug`) with architecture, implementation notes, and honest limitations
  - `03 / Technical Skills` — Instant-scan 4-column hairline grid + verified LeetCode breakdown bar
  - `04 / Education & Journey` — Clean 3-entry timeline
  - `05 / Resume` — View PDF, Download Resume, and one-tap **Save Contact (`.vcf`)**
  - `06 / Contact` — Copy Email / Phone, social links, and a 3-field validated `mailto:` form
- **Responsive & Accessible**: Works cleanly across desktop, tablet, and mobile with `prefers-reduced-motion` support and keyboard focus outlines.

---

## Commands

```bash
npm install
npm run dev      # local development server
npm run lint     # oxlint check
npm run build    # type-check + production build into dist/
npm run preview  # preview production build locally
```

---

## Structure

```text
src/
  assets/       # Verified repository screenshot (ai-nids-dashboard.png)
  components/   # Navbar, Footer, ChapterHeader, ProofStrip, HalftonePortraitCanvas, PerspectiveCanvas, ArchitectureDiagram, ScrollProgress, ToastProvider
  data/         # profile.ts, projects.ts, skills.ts
  hooks/        # useTheme.ts, useToast.ts
  pages/        # HomePage.tsx, ProjectDetailPage.tsx, NotFoundPage.tsx
  sections/     # HeroSection, AboutSection, ProjectsSection, SkillsSection, ExperienceSection, ResumeSection, ContactSection
  utils/        # vcard.ts
public/
  profile.jpg
  favicon.svg
  og-image.png
  robots.txt
  sitemap.xml
  resume/Ronak_Thakur_Resume.pdf
```

---

## Deployment

- **GitHub Pages (Live)**: Built with `VITE_BASE_PATH=/ronak-portfolio/` and deployed to `gh-pages`.
- **Vercel Ready**: `vercel.json` is configured for root `/` SPA rewrites and security headers.
