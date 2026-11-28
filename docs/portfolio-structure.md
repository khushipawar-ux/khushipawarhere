Here's a structure that keeps all your text in data files, so the headline you pick later is a one-line change.

## Setup

```bash
npx create-next-app@latest khushi-portfolio
# choose: TypeScript, ESLint, Tailwind, src/ directory, App Router

cd khushi-portfolio
npx shadcn@latest init
npx shadcn@latest add button dialog tabs badge
npm i motion lucide-react next-themes
```

- **shadcn/ui** gives you the accessible Dialog (for the resume modal), Tabs (for the skills filter), and Button.
- **Motion** (the library formerly called Framer Motion) handles the scroll and fade-in animations.
- **lucide-react** provides icons, and **next-themes** handles dark and light mode.
- Depending on the Tailwind version the installer picks, your theme colors live either in `globals.css` (v4) or `tailwind.config.ts` (v3).

## Folder structure

```
khushi-portfolio/
├─ public/
│  ├─ resume/
│  │  ├─ Khushi_Pawar_AIML_Resume.pdf
│  │  └─ Khushi_Pawar_Python_Developer_Resume.pdf
│  ├─ images/projects/          # one screenshot per project
│  ├─ og-image.png              # preview image when the link is shared
│  └─ favicon.ico
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx             # fonts, metadata, theme provider
│  │  ├─ page.tsx               # stacks all sections in order
│  │  ├─ globals.css
│  │  ├─ not-found.tsx
│  │  ├─ sitemap.ts · robots.ts
│  │  └─ projects/[slug]/page.tsx   # optional: full case-study pages
│  ├─ components/
│  │  ├─ layout/    Navbar.tsx · Footer.tsx · ThemeToggle.tsx
│  │  ├─ sections/  Hero.tsx · Projects.tsx · Experience.tsx · Skills.tsx
│  │  │             · About.tsx · Education.tsx · Contact.tsx
│  │  ├─ ProjectCard.tsx · ExperienceItem.tsx · SkillGroup.tsx
│  │  ├─ StatCard.tsx · SectionHeading.tsx
│  │  ├─ TypingText.tsx         # rotating role line
│  │  ├─ ResumeModal.tsx        # two tabs, one PDF each
│  │  └─ ui/                    # shadcn components land here
│  ├─ data/                     # ALL your copy lives here
│  │  ├─ site.ts · projects.ts · experience.ts
│  │  ├─ skills.ts · education.ts · stats.ts
│  ├─ lib/utils.ts
│  └─ types/index.ts
├─ next.config.ts
└─ package.json
```

## The key idea: copy lives in `src/data`

Components only render data, so changing text never means touching layout code. Here's `site.ts`, with your undecided headline as a swappable option:

```ts
// src/data/site.ts
export const site = {
  name: "Khushi Pawar",
  email: "pawarkhushi.1204@gmail.com",
  location: "Pune, Maharashtra",
  roles: ["AI/ML Engineer", "Python Backend Developer", "GenAI Builder"],
  kicker: "I teach machines to read Hindi, Marathi, and English.", // change this line to switch headline
  links: {
    github: "https://github.com/khushipawar-ux",
    linkedin: "https://linkedin.com/in/khushipawar12",
  },
};
```

And one project entry in `projects.ts`, with a type so the editor catches missing fields:

```ts
// src/types/index.ts
export type Project = {
  slug: string;
  title: string;
  category: string;       // "Fraud Detection", "RAG", ...
  date: string;           // "Aug 2025 – Mar 2026"
  oneLiner: string;
  why: string;
  what: string;
  how: string;
  result?: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
};
```

`ProjectCard` maps over the `projects` array, so adding a project is just adding one object.

## Server vs client components

Most sections are plain server components with no JavaScript shipped to the browser. Only the interactive pieces need `"use client"` at the top of the file:
- `TypingText` (animation)
- `ResumeModal` (open and close state)
- the skills filter tabs inside `Skills`
- `ThemeToggle` and the mobile menu in `Navbar`

Knowing this split is a good thing to be able to explain in interviews, since it's a common Next.js question.

## Build order

1. Scaffold the project, add the data files, and paste in your copy.
2. `layout.tsx` with fonts, metadata, theme provider, Navbar, and Footer.
3. Hero with kicker, name, typing roles, and stats strip.
4. Projects (cards first, then optional `/projects/[slug]` pages).
5. Experience, Skills (with the filter tabs), Education, About.
6. Resume modal, with the PDFs in `public/resume/`.
7. Contact section as a `mailto:` link first, since that needs no backend.
8. Polish: responsive checks on mobile, SEO metadata, Open Graph image, sitemap, and Lighthouse.
9. Push to GitHub and import the repo into Vercel.

## A few tips
- Keep your demos on Hugging Face Spaces and link them from the `liveUrl` field.
- Write a good README for the portfolio repo itself (screenshot, stack, how to run it). Recruiters do open it.
- Don't add a contact form with a backend until the rest is done. Start with `mailto:` and add Resend later if you want one.

When you've picked the headline, I can write the starter code for `site.ts`, the data files with all your copy filled in, and the Hero component.