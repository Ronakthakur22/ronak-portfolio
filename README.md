# Ronak Thakur — Personal Developer Portfolio

A clean, responsive, recruiter-focused personal portfolio website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and **React Router**.

All project descriptions, architecture diagrams, metrics, and coding statistics are sourced directly from Ronak Thakur's public GitHub repositories and verified LeetCode profile snapshot (`RONAKTHAKUR_22`). No fake internships, awards, certifications, testimonials, or proficiency percentages are included.

---

## Features

- **Light default theme + persistent Dark Mode** (`localStorage` key: `rt-theme`, anti-FOUC init script in `index.html`)
- **Responsive Sticky Navbar** with active-section scrollspy indicator, `RT.` brand mark, Resume link, and mobile hamburger menu
- **Hero Section** with animated statement sequence, primary CTAs, verified social profiles, availability label, editable photo placeholder, and subtle animated network topology visual
- **Dedicated Project Case-Study Pages** (`/projects/ai-nids`, `/projects/hostelhub-ai-secure`, `/projects/smart-banking-system`) with overview, problem statement, architecture diagram, verified metrics, repository screenshot (AI-NIDS), code snippet, and documented known limitations
- **Interactive Project Explorer** filtering across Software Development, Cybersecurity, and AI / Machine Learning
- **Optional Live GitHub Sync** via GitHub's unauthenticated public API with silent fallback to curated verified repositories when rate-limited or offline
- **Interactive Terminal** (`help`, `about`, `skills`, `projects`, `github`, `linkedin`, `leetcode`, `resume`, `clear`)
- **Command Palette** (`Ctrl+K` / `Cmd+K`) for keyboard navigation across sections, projects, profiles, theme toggle, and resume
- **Verified LeetCode Snapshot** (`102` solved — `42` Easy, `53` Medium, `7` Hard, `50 Days Badge 2026`, verified 26 Dec 2026)
- **Resume Section** with preview layout, View Resume button, and Download Resume PDF integration
- **Validated Contact Form** supporting an optional endpoint (`VITE_CONTACT_ENDPOINT`) or clean `mailto:` fallback + Copy Email button
- **Accessibility & Polish**: semantic HTML, skip link, keyboard focus rings, `prefers-reduced-motion` support, desktop-only subtle cursor ring, scroll progress bar, floating back-to-top button
- **SEO Ready**: title, meta description, Open Graph & Twitter preview image (`public/og-image.png`), JSON-LD `Person` schema, `favicon.svg`, `robots.txt`, `sitemap.xml`

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

---

## Editable Placeholders Checklist

Before publishing, customize these clearly marked placeholders:

1. **Profile Photo**
   - Drop your headshot at `public/profile.jpg`. The hero frame automatically detects and renders it (otherwise it gracefully shows the studio placeholder).
2. **Resume PDF**
   - Replace `public/resume/Ronak_Thakur_Resume.pdf` with your final resume PDF. Both **View Resume** and **Download Resume** buttons link directly to this path.
3. **Contact Email & Form Endpoint**
   - Copy `.env.example` to `.env` and set `VITE_CONTACT_EMAIL` (and optionally `VITE_CONTACT_ENDPOINT`), or edit `contactEmail` in `src/data/profile.ts`.
4. **Canonical URL & Sitemap**
   - Replace `https://ronakthakur.vercel.app` inside `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `.env.example` once your production domain is assigned.
5. **Future Timeline & LeetCode Updates**
   - Add internships or certifications in `src/data/timeline.ts`.
   - Update your LeetCode solved counts inside `src/data/profile.ts`.

---

## Project Structure

```text
src/
  assets/       # Verified repository screenshots (ai-nids-dashboard.png)
  components/   # Navbar, CommandPalette, InteractiveTerminal, HeroVisual, ProjectCard, etc.
  data/         # profile.ts, skills.ts, projects.ts, timeline.ts
  hooks/        # useTheme, useActiveSection, useGitHubRepos
  pages/        # HomePage, ProjectDetailPage, NotFoundPage
  sections/     # Hero, About, Skills, Projects, Terminal, Experience, Achievements, Resume, Contact
  styles/       # Shared Framer Motion configuration
public/
  favicon.svg
  og-image.png
  robots.txt
  sitemap.xml
  resume/
    Ronak_Thakur_Resume.pdf
```

---

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in **Vercel** (Framework Preset: **Vite**).
3. Configure optional environment variables from `.env.example` under **Project Settings → Environment Variables**.
4. Keep defaults:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. `vercel.json` is already included for SPA route rewrites (`/projects/:slug`) and security headers.
