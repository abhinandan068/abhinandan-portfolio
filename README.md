# Abhinandan S — Portfolio

A modern, animated, dark-themed personal portfolio built with React 19, Vite, Tailwind CSS, and Framer Motion — generated from the resume of Abhinandan S (CS student, web/Java backend focus, AI/AR projects).

## Tech Stack

- **React 19** + **Vite** — app shell and build tooling
- **Tailwind CSS** — utility-first styling with a custom design token palette
- **Framer Motion** — scroll reveals, hero animation, hover/tap micro-interactions
- **React Router** — routing shell (single-page, hash-scroll navigation)
- **Lucide React** + **React Icons** — iconography
- **React Type Animation** — animated hero title

## Getting Started

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Visit `http://localhost:5173`.

### Build for production

```bash
npm run build
```

Output goes to `dist/`.

### Preview the production build

```bash
npm run preview
```

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy — Vercel will auto-detect everything else.

Alternatively, via CLI:

```bash
npm i -g vercel
vercel
```

## Folder Structure

```
src/
├── assets/images/       Static images (add real photos/screenshots here)
├── components/
│   ├── layout/           Navbar, MobileMenu, Footer
│   ├── sections/         Hero, About, Skills, Projects, Research, Education, Contact
│   ├── ui/                Reusable primitives: Button, Card, Badge, ScrollReveal, etc.
│   └── project/          ProjectCard
├── data/                  profile.js, skills.js, projects.js, research.js, education.js
├── hooks/                 useScrollSpy, useActiveSection
├── layouts/               MainLayout
├── utils/                  validateForm
├── styles/                 index.css (Tailwind + custom CSS)
├── App.jsx
└── main.jsx
```

## Customization Guide

**All personal content lives in `src/data/`** — you never need to touch component code to update your info:

- `profile.js` — name, title, contact info, social links, hero/about copy, resume file path
- `skills.js` — skill categories and items
- `projects.js` — project cards (add `githubUrl` / `liveUrl` to make those buttons appear)
- `research.js` — research timeline entries
- `education.js` — education timeline entries

**To add your resume PDF:** drop a file named `resume.pdf` into `public/`, replacing the placeholder note at `public/README-resume.txt`.

**To add a real headshot:** put an image in `src/assets/images/`, import it in `src/components/sections/Hero.jsx`, and replace the placeholder `<span>AS</span>` block with an `<img>`.

**To add project screenshots:** same pattern — import into `src/components/project/ProjectCard.jsx` and swap out the placeholder `<Layers />` block.

**To wire up the contact form:** `Contact.jsx` currently only simulates submission (no backend). Connect it to a service like [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com), or point it at your own API route.

**Colors, fonts, spacing:** all design tokens are defined in `tailwind.config.js` under `theme.extend` — edit there to restyle globally.

## Notes on Content Accuracy

Every project, skill, education, and research entry in this portfolio is sourced directly from the uploaded resume. Where the resume didn't specify a detail (e.g., GitHub/live links for projects, a professional photo, "challenges/solution" narratives), the corresponding UI element is either hidden or left as a clearly marked placeholder rather than invented — search `TODO` in the codebase to find every spot that needs your input.
