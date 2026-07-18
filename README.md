# Haiqa Ashfaq — Portfolio

A premium personal portfolio built with React + Vite, Framer Motion, and React Router.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Structure

- `src/pages` — Home (single-page sections) and the Health Check case-study page
- `src/components/sections` — Hero, About, Experience, Skills, Projects, Certifications, Education, Contact
- `src/components` — Navbar, Footer, LoadingScreen, ScrollProgress, ScrollToTop, Reveal, AnimatedCounter
- `src/context/ThemeContext.jsx` — light/dark theme with localStorage persistence
- `src/data/portfolioData.js` — all editable content in one place
- `public/resume/Haiqa_Ashfaq_Resume.pdf` — the resume opened by the "Resume" button in the navbar and hero

## Notes

- Update `src/data/portfolioData.js` to change any text, links, or project details.
- Replace `public/resume/Haiqa_Ashfaq_Resume.pdf` with a newer resume file any time — the filename can stay the same, or update `personal.resumeUrl` in `portfolioData.js` if you rename it.
- The contact form in `src/components/sections/Contact.jsx` is front-end only (no email backend wired up yet) — hook it up to a form service (e.g. Formspree) or your own API when ready.
