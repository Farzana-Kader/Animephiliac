# Animephiliac — AI & Cybersecurity Innovation Studio

> Engineering Intelligence. Securing Tomorrow.

The official website for **Animephiliac**, a collaborative innovation studio focused on AI agent engineering, AI-powered cybersecurity, and research. Built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Getting started

Requirements: Node.js LTS, npm, Git.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check |
| `npm run check` | Lint + typecheck + build |

## Site structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout, fonts, metadata
│   ├── page.tsx              # Home
│   ├── projects/             # Listing + [slug] case studies
│   ├── solutions/            # Listing + [slug] service pages
│   ├── research/             # Listing + [slug] publications
│   ├── articles/             # Listing + [slug] articles
│   ├── simulations/          # Interactive demos
│   ├── about/                # Studio story and values
│   ├── team/                 # Team and collaborators
│   ├── contact/              # Enquiry form
│   ├── privacy/ terms/       # Legal pages
│   ├── not-found.tsx         # 404
│   ├── sitemap.ts robots.ts  # SEO
│   └── api/contact/          # Validated form endpoint
├── components/
│   ├── ui/                   # Buttons, cards, badges, sections
│   ├── layout/               # Header, footer
│   └── home/                 # Home page sections
├── data/                     # Typed content records
└── lib/                      # Shared helpers
```

## Content editing

Content lives in typed data files under `src/data/`:

- `projects.ts` — project records and case studies
- `solutions.ts` — deliverable capabilities
- `research.ts` — publications
- `articles.ts` — technical writing

Each record is validated by TypeScript at build time. Update statuses honestly (`completed`, `in-progress`, `prototype`, `experimental`, `archived`) and ownership labels (`studio`, `academic`, `personal`, `partner`, `open-source-contribution`).

## Contact form

`src/app/api/contact/route.ts` validates submissions with Zod. Email delivery is currently a stub; integrate a provider (e.g. Resend) and set the variables in `.env.example`. Do not log message bodies or personal data.

## Design system

- **Navy** `#0B1020` — dark hero, footer, feature bands
- **Electric blue** `#3B82F6` — primary actions and links
- **Green** `#10B981` — success states only
- **Light** `#F8FAFC` — content areas
- Headings: Space Grotesk · Body: Inter · Code: JetBrains Mono

Mobile-first responsive layout, WCAG 2.2 AA targets, `prefers-reduced-motion` support, visible focus states.

## Deployment

The app lives in the `animephiliac/` subfolder of the repository. When importing to Vercel, set the **Root Directory** to `animephiliac`. Configure environment variables in the dashboard, connect the domain, and verify HTTPS and the contact flow in production.

```bash
npm run check   # run before deploying
```
