# khushipawarhere
My Portfolio Site

Personal portfolio of Khushi Pawar, an AI/ML Engineer and Python Developer based in Pune, India. It showcases five end-to-end AI/ML projects, internship experience, skills, and a downloadable resume.

**Live site:** [https://your-site-url]

![Portfolio screenshot](./public/screenshot.png)
<!-- Add a screenshot of the home page at public/screenshot.png -->

## Features

- Single-page layout: Hero, Projects, Experience, Skills, About, Education, Contact
- Project cards with category, date, short story, tech stack, live demo and GitHub links
- Skills grouped by category, with filter tabs
- Resume modal with two versions (AI/ML Engineer and Python Developer), each with a PDF download
- Dark and light theme
- Responsive from mobile to desktop
- All content kept in `src/data`, so text changes never touch the layout code

## Tech stack

- **Framework:** Next.js (App Router) with TypeScript
- **Styling:** Tailwind CSS and shadcn/ui
- **Animation and icons:** Motion, lucide-react
- **Theming:** next-themes
- **Hosting:** Vercel

## Project structure

```
src/
├─ app/            # routes, layout, global styles
├─ components/     # layout, sections, and reusable UI pieces
├─ data/           # all site content (projects, experience, skills, ...)
├─ lib/            # small helpers
└─ types/          # shared TypeScript types
public/
├─ resume/         # resume PDFs
└─ images/         # project screenshots and the social preview image
```

## Getting started

**Prerequisites:** Node.js 20.9 or later (the current LTS release is recommended), and Git.

```bash
# 1. Clone the repository
git clone https://github.com/khushipawar-ux/[repo-name].git
cd [repo-name]

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other scripts

| Command | What it does |
|---|---|
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the production build locally |
| `npm run lint` | Runs ESLint |

## Editing the content

Everything shown on the site lives in `src/data`:

| File | Controls |
|---|---|
| `site.ts` | Name, headline, rotating roles, contact details, social links |
| `projects.ts` | Project cards (dates, story, stack, demo and GitHub links) |
| `experience.ts` | Internship and leadership entries |
| `skills.ts` | Skill groups and filter categories |
| `education.ts` | Degrees, certifications, achievements |
| `stats.ts` | Hero stats strip |

To add a project, add one object to the array in `projects.ts`. The card appears automatically.

## Deployment

The site is deployed on [Vercel](https://vercel.com). Pushing to the `main` branch triggers a new deployment automatically.

To deploy your own copy: push the repo to GitHub, import it in Vercel, and keep the default Next.js settings.

## Contact

- Email: pawarkhushi.1204@gmail.com
- LinkedIn: [linkedin.com/in/khushipawar12](https://linkedin.com/in/khushipawar12)
- GitHub: [github.com/khushipawar-ux](https://github.com/khushipawar-ux)
