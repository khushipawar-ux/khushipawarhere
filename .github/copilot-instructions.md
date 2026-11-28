# Copilot instructions: Khushi Pawar portfolio

## Project
Personal portfolio for Khushi Pawar (AI/ML Engineer and Python Developer). A single-page site built with Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Motion, lucide-react, and next-themes. Deployed on Vercel.

## Source of truth
- Page copy: `docs/portfolio-text.md`. Use it word for word. Never invent, reword, or add content, metrics, links, or dates. If something is missing, keep the [bracketed] placeholder and tell me.
- Structure: `docs/portfolio-structure.md`. If the two files disagree, `portfolio-text.md` wins (for example, the old kicker text in the structure file is outdated).
- Resume PDFs live in `public/resume/` with the file names given in the text file.

## Architecture rules
- All content lives in `src/data` (`site.ts`, `projects.ts`, `experience.ts`, `skills.ts`, `education.ts`, `stats.ts`), typed through `src/types/index.ts`. Components only render data and contain no hard-coded copy.
- Server components by default. Add `"use client"` only where interactivity needs it: TypingText, ResumeModal, the Skills filter tabs, ThemeToggle, and the mobile menu in Navbar.
- Use `next/image` for images and `next/link` for internal links. Use semantic HTML.
- No database, no backend, and no API routes. Contact is `mailto:` links.
- TypeScript strict mode, no `any`, and the `@/` import alias.
- Prefer shadcn/ui components (Button, Dialog, Tabs, Badge) over custom ones.
- Hide a button (for example "View Live") when its URL is missing instead of rendering a dead link.
- Follow whichever Tailwind version `create-next-app` installed.

## Design direction
- Dark-first, with a light theme toggle. One accent color. Minimal, with generous spacing.
- Monospace font for the hero kicker and small labels, clean sans-serif for body text.
- Subtle fade-in on scroll, and respect `prefers-reduced-motion`.
- Mobile-first and responsive.
- Accessible: alt text, visible focus states, good contrast, and a keyboard-friendly modal and tabs.

## Workflow
- Work one section at a time.
- After each change, run `npm run lint` and `npm run build`, and fix any errors before finishing.
- End each task with a short list of the files you changed.
- Do not add dependencies other than shadcn/ui, motion, lucide-react, and next-themes without asking me.
- When unsure about a Next.js API, check the current Next.js docs. Do not use older Pages Router patterns.