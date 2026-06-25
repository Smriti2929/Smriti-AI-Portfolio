# Smriti Asthana — Portfolio

AI/ML Engineer Portfolio built with React + Vite + Tailwind CSS v4 + Framer Motion.

## Tech Stack

- **React 18** + TypeScript
- **Vite 6** (build tool)
- **Tailwind CSS v4** (via `@tailwindcss/vite` plugin)
- **Framer Motion** (animations)
- **shadcn/ui** components (Radix UI primitives)
- **react-hook-form** + **Zod** (form validation)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production → dist/
npm run build

# Preview production build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo
3. Framework: **Vite** (auto-detected)
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy**

## Deploy to Netlify

1. Push to GitHub
2. Connect repo on [app.netlify.com](https://app.netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy site**

## Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf          ← downloadable resume
├── src/
│   ├── assets/
│   │   └── profile.jpg     ← profile photo
│   ├── components/
│   │   ├── sections/       ← Hero, About, Skills, Projects, ...
│   │   └── ui/             ← shadcn/ui components
│   ├── hooks/              ← use-theme, use-toast, use-mobile
│   ├── lib/
│   │   └── utils.ts        ← cn() helper
│   └── pages/
│       └── Home.tsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js      ← Tailwind v4: config via src/index.css
├── postcss.config.js
└── tsconfig.json
```

## Notes

- **Tailwind CSS v4**: configured via `src/index.css` using the `@tailwindcss/vite` Vite plugin.
  `tailwind.config.js` is included for tooling compatibility but Tailwind v4 reads config from CSS.
- **Contact form**: opens the visitor's email client pre-filled with their message (no backend required).
- **Resume**: replace `public/resume.pdf` with your updated resume at any time.

## Customisation

| What to change | File |
|---|---|
| Profile photo | `src/assets/profile.jpg` |
| Resume PDF | `public/resume.pdf` |
| Hero content | `src/components/sections/Hero.tsx` |
| Projects | `src/components/sections/Projects.tsx` |
| Skills | `src/components/sections/Skills.tsx` |
| Theme colors | `src/index.css` (CSS variables) |
