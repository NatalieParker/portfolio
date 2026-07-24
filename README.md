# Natalie Parker — Portfolio

A single-page portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

## Updating Content

Edit the JSON files in `src/data/` — no component changes needed:

| File | What to update |
|---|---|
| `profile.json` | Name, bio, email, GitHub URL, LinkedIn URL, resume path |
| `skills.json` | Skill categories and technologies |
| `projects.json` | Project cards, tags, repo links, categories |
| `experience.json` | Jobs, internships, leadership roles |
| `education.json` | School, degree, graduation date, highlights |

Replace `public/resume.pdf` with your actual resume PDF.

## Deploy

This project is configured for [Vercel](https://vercel.com):

1. Push to GitHub
2. Import the repository in Vercel
3. Deploy — no extra configuration required

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
