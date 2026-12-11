# Animephiliac --- Website Development Workflow

**Project:** Animephiliac\
**Positioning:** AI & Cybersecurity Innovation Studio\
**Tagline:** Engineering Intelligence. Securing Tomorrow.\
**Primary audiences:** Hiring companies, recruiters, customers, research
collaborators and industry partners\
**Design direction:** Hybrid corporate technology --- dark, high-impact
hero sections with clean, light content areas\
**Technology:** Node.js, Next.js, React, TypeScript and Tailwind CSS\
**Document purpose:** Main implementation workflow and delivery
checklist

------------------------------------------------------------------------

## 1. Product vision and principles

Animephiliac is a collaborative innovation studio, not an individual
portfolio. The website must present collective work while clearly
crediting the people and organizations involved.

### Primary outcomes

1.  Help recruiters assess real technical capability, project
    contributions and team expertise.
2.  Help customers understand the studio's current capabilities and
    submit relevant enquiries.
3.  Help research collaborators discover publications, experiments and
    technical interests.
4.  Provide a durable home for projects, simulators, articles, research
    and future products.

### Non-negotiable principles

-   Evidence before claims: publish only verified capabilities, results
    and credentials.
-   Clear attribution: distinguish studio-owned work, personal work,
    academic work, partner work and open-source contributions.
-   Honest project status: use Completed, In Progress, Prototype,
    Experimental or Archived accurately.
-   Security by design: collect minimal data, protect forms and secrets,
    and obtain written authorization for security testing.
-   Accessibility by default: target WCAG 2.2 AA.
-   Performance by default: optimize for real mobile devices and Core
    Web Vitals.
-   Progressive complexity: launch a strong content-led website before
    adding a database, CMS, accounts or dashboards.

------------------------------------------------------------------------

## 2. Brand and design system

### Brand identity

**Name:** Animephiliac\
**Descriptor:** AI & Cybersecurity Innovation Studio\
**Tagline:** Engineering Intelligence. Securing Tomorrow.

**Positioning statement**

Animephiliac is a collaborative innovation studio focused on designing
and developing intelligent AI systems, cybersecurity technologies and
practical engineering solutions through research, experimentation and
collaboration.

### Visual direction

Use a hybrid visual system:

-   Dark navy hero, selected feature bands, simulator experiences and
    footer.
-   Light backgrounds for project details, articles, research, team
    profiles and contact content.
-   Electric blue for primary actions and links.
-   Green for genuine success or completion states, not decoration.
-   Real project screenshots, diagrams and demonstrations instead of
    generic technology stock imagery.
-   Subtle transitions and micro-interactions; avoid excessive glow,
    parallax and animation.

### Suggested design tokens

  Token              Value       Usage
  ------------------ ----------- ----------------------------
  Navy               `#0B1020`   Dark hero and footer
  Slate              `#111827`   Dark surfaces
  Slate border       `#1E293B`   Dark borders
  Electric blue      `#3B82F6`   Primary actions
  Green              `#10B981`   Success states
  Light background   `#F8FAFC`   Main light sections
  White              `#FFFFFF`   Cards and content surfaces
  Main text          `#0F172A`   Light-theme text
  Muted text         `#475569`   Supporting text

### Typography

-   Headings: Space Grotesk or a similar modern sans-serif.
-   Body: Inter or a similarly legible sans-serif.
-   Technical labels/code: JetBrains Mono.
-   Use a restrained type scale, comfortable line lengths and consistent
    heading hierarchy.
-   Load fonts efficiently; prefer self-hosted WOFF2 or a
    privacy-conscious font provider.

### Layout rules

-   Content max-width: approximately 1200--1280px.
-   Use a consistent spacing scale based on 4px or 8px increments.
-   Use consistent radii, borders, shadows and button sizes.
-   Design mobile layouts intentionally rather than merely shrinking
    desktop layouts.
-   Provide visible keyboard focus and adequate contrast.
-   Respect `prefers-reduced-motion`.
-   Avoid layout shifts by reserving image dimensions and loading fonts
    carefully.

------------------------------------------------------------------------

## 3. Sitemap and route plan

Primary navigation:

`Home | Projects | Solutions | Research | Simulations | About | Contact`

Keep the Team page accessible from About and the footer. Promote it to
primary navigation if the team grows.

  -----------------------------------------------------------------------
  Page                    Route                   Purpose
  ----------------------- ----------------------- -----------------------
  Home                    `/`                     Explain the studio and
                                                  direct visitors

  Projects                `/projects`             Browse the studio's
                                                  work

  Project detail          `/projects/[slug]`      Evidence-rich project
                                                  case study

  Solutions               `/solutions`            Explain deliverable
                                                  capabilities

  Solution detail         `/solutions/[slug]`     Explain an individual
                                                  service

  Research                `/research`             Browse papers and
                                                  research

  Research detail         `/research/[slug]`      Publication details

  Articles                `/articles`             Technical writing

  Article detail          `/articles/[slug]`      Individual article

  Simulations             `/simulations`          Browse interactive
                                                  demonstrations

  Simulation detail       `/simulations/[slug]`   Demo, instructions and
                                                  safety notes

  About                   `/about`                Story, mission,
                                                  approach and values

  Team                    `/team`                 Contributors and roles

  Contact                 `/contact`              Recruitment, business
                                                  and research enquiries

  Privacy                 `/privacy`              Privacy information

  Terms                   `/terms`                Terms of use

  Not found               framework 404           Helpful recovery and
                                                  navigation
  -----------------------------------------------------------------------

### Header and footer

Header: - Wordmark and descriptor. - Responsive navigation. - Primary
CTA: "Let's Collaborate". - Accessible mobile menu with correct focus
behavior.

Footer: - Short studio description. - Main page links. - Project and
research links. - GitHub and LinkedIn links, once official profiles
exist. - Contact email. - Privacy and terms. - Copyright notice. - Do
not display invented addresses, phone numbers, clients or social
accounts.

------------------------------------------------------------------------

## 4. Page-by-page content requirements

### 4.1 Home

Recommended order:

1.  Navigation.
2.  Dark hero: "Engineering Intelligence. Securing Tomorrow."
3.  One-sentence explanation of the studio.
4.  Two CTAs: "Explore Our Work" and "Let's Collaborate".
5.  Studio introduction.
6.  Three capability pillars:
    -   AI Agent Engineering
    -   AI-Powered Cybersecurity
    -   Research & Innovation
7.  Three or four featured projects.
8.  Engineering approach: Research → Design → Build → Validate.
9.  Research and publication highlights.
10. Team and collaborator introduction.
11. Verified trust indicators, if available.
12. Dark collaboration CTA.
13. Footer.

Do not add arbitrary counters such as "50+ projects" or "10 years of
experience". Only show metrics supported by evidence.

### 4.2 Projects

Include: - Introductory statement. - Search and category filters where
useful. - Status filters. - Featured projects. - Project cards with
title, short summary, category, status and technologies. - Links to case
studies, GitHub, documentation and demos where available.

Suggested categories: - AI & Agents - Cybersecurity - Software
Engineering - Research & Development - Interactive Simulations

Suggested statuses: - Completed - In Progress - Prototype -
Experimental - Archived

### 4.3 Project case study

Use a reusable template:

1.  Project title, category and status.
2.  Short overview.
3.  Problem statement.
4.  Objectives and scope.
5.  Proposed solution.
6.  Architecture diagram.
7.  Technologies and tools.
8.  Features.
9.  Team members and individual contributions.
10. Screenshots, video or live demo.
11. Testing methodology.
12. Results and evidence.
13. Limitations and future work.
14. GitHub, documentation, research and demo links.
15. Related projects.
16. Relevant CTA.

Always state whether the work is a studio project, personal project,
academic project, partner project or contribution to an external
project. Obtain permission before publishing partner names, logos,
screenshots or confidential details.

### 4.4 Solutions

Initial capability categories: - AI Agent Development - Cybersecurity
Automation - AI Security Research and Evaluation - Intelligent Software
Engineering

Each service page should explain: - The problem addressed. - What the
studio can currently deliver. - Expected deliverables. - Relevant
verified case studies. - Engagement process. - Scope boundaries and
prerequisites. - Enquiry CTA.

Do not market a service as commercially available until the team can
responsibly deliver it. Label emerging capabilities as experimental or
research-stage.

### 4.5 Research and articles

Research records should include: - Title and abstract. - Authors and
affiliations, where appropriate. - Publication date. - Status:
Published, Submitted, Preprint, Independent Research or In Progress. -
Methodology. - References. - PDF or external publication URL. - Related
projects.

Never describe submitted or unpublished work as peer-reviewed or
published.

### 4.6 Simulations

Potential demonstrations: - Synthetic network security simulator. -
Phishing message classification using synthetic examples. - AI agent
workflow visualization. - Digital forensics evidence timeline with
synthetic data. - Incident response tabletop simulation.

Each demo must include: - Learning objective. - Instructions. -
Technical explanation. - Data and safety disclaimer. - Limitations. - No
connection to production systems or real customer data unless explicitly
designed, authorized and secured for that purpose.

### 4.7 About and Team

About: - Studio story. - Mission and vision. - Engineering philosophy. -
Research philosophy. - Collaboration model. - Responsible technology
principles.

Team profiles: - Name and approved photo. - Accurate role or project
designation. - Short biography. - Technical interests and skills. -
Selected contributions. - Professional links.

Do not imply that proposed roles are filled. Obtain each person's
consent before publishing their details.

### 4.8 Contact

Enquiry categories: - Recruitment - Business / Project - Research
Collaboration - Partnership - General

Suggested fields: - Name - Organization (optional) - Business email -
Enquiry category - Subject - Message - Optional brief attachment, only
if secure upload is implemented

Add privacy information, validation, spam protection and a clear
success/error state. Provide a direct email alternative.

------------------------------------------------------------------------

## 5. Technology architecture

### Recommended initial stack

  -----------------------------------------------------------------------
  Layer                   Technology              Purpose
  ----------------------- ----------------------- -----------------------
  Runtime                 Node.js LTS             JavaScript runtime

  Framework               Next.js App Router      React framework,
                                                  routing and rendering

  UI                      React                   Components

  Language                TypeScript              Static type checking

  Styling                 Tailwind CSS            Design system
                                                  implementation

  Content                 MDX or structured local Projects, articles and
                          data                    profiles

  Validation              Zod                     Validate structured
                                                  content and form inputs

  Forms                   Server Actions or Route Secure enquiry
                          Handlers                submission

  Hosting                 Vercel or equivalent    Deployment

  Source control          GitHub                  Version control and CI

  Analytics               Privacy-conscious       Measure useful site
                          analytics               engagement
  -----------------------------------------------------------------------

Use the current stable, mutually compatible versions at project
creation. Check the official Next.js, Node.js and Tailwind CSS
documentation rather than copying commands from outdated tutorials.

### Architecture decision

**Release 1:** Static or build-time content using MDX/TypeScript data.
No database or user accounts are required.

**Later:** Introduce a CMS or database if non-developers need to update
content frequently, or if contributor workflows require authentication
and editorial permissions.

Potential later backend: - Node.js Route Handlers or a separate Node.js
API. - PostgreSQL or MySQL. - Auth only if an actual admin or
contributor workflow requires it. - Object storage for approved media
uploads.

Do not add microservices, a complex admin panel or AI chatbot to the
first release without a demonstrated need.

------------------------------------------------------------------------

## 6. Project setup workflow

### Prerequisites

Install: - Current Node.js LTS. - npm (bundled with Node.js) or another
chosen package manager. - Git. - VS Code or another editor. - GitHub
account and repository.

Verify:

``` bash
node --version
npm --version
git --version
```

### Create the Next.js application

``` bash
npx create-next-app@latest animephiliac
cd animephiliac
```

When prompted, choose: - TypeScript: Yes - ESLint: Yes - Tailwind CSS:
Yes - App Router: Yes - `src/` directory: Yes - Import alias: `@/*` -
Use a `AGENTS.md` or other assistant instruction file if your team uses
one.

Install any additional libraries only when a real implementation need
appears. Possible choices: - `lucide-react` for icons. - `zod` for
schema validation. - A suitable MDX integration for authored content. -
A small animation library only if CSS transitions are insufficient.

Start development:

``` bash
npm run dev
```

Open `http://localhost:3000`.

### Initial Git setup

``` bash
git init
git add .
git commit -m "chore: initialize Animephiliac website"
```

Create a GitHub repository named `animephiliac` and connect it using the
repository URL provided by GitHub:

``` bash
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git branch -M main
git push -u origin main
```

Never commit `.env` files, credentials, API keys, private certificates
or confidential project material.

------------------------------------------------------------------------

## 7. Suggested folder structure

``` text
animephiliac/
├── public/
│   ├── images/
│   ├── logos/
│   ├── projects/
│   ├── team/
│   └── documents/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── solutions/
│   │   ├── research/
│   │   ├── articles/
│   │   ├── simulations/
│   │   ├── about/
│   │   ├── team/
│   │   ├── contact/
│   │   ├── privacy/
│   │   ├── terms/
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── projects/
│   │   ├── research/
│   │   ├── team/
│   │   ├── contact/
│   │   └── ui/
│   │
│   ├── content/
│   │   ├── projects/
│   │   ├── research/
│   │   ├── articles/
│   │   ├── simulations/
│   │   └── people/
│   │
│   ├── data/
│   ├── lib/
│   ├── types/
│   └── styles/
│
├── tests/
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

Create folders as they become useful; avoid empty abstractions. Keep
components small and reusable, but do not split every line of markup
into a component.

------------------------------------------------------------------------

## 8. Content model and data structures

Use validated, typed content records. A project record may follow this
shape:

``` ts
export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "prototype"
  | "experimental"
  | "archived";

export type ProjectOwnership =
  | "studio"
  | "academic"
  | "personal"
  | "partner"
  | "open-source-contribution";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: string;
  status: ProjectStatus;
  ownership: ProjectOwnership;
  technologies: string[];
  contributors: {
    name: string;
    role: string;
    profileUrl?: string;
  }[];
  problem: string;
  solution: string;
  features: string[];
  results?: string[];
  limitations?: string[];
  image?: string;
  githubUrl?: string;
  demoUrl?: string;
  documentationUrl?: string;
  publishedAt?: string;
  featured: boolean;
}
```

Other content types:

**Person** - `slug`, `name`, `role`, `bio`, `skills`, `image`, `links`,
`visibility`, `consentConfirmed`.

**Publication** - `slug`, `title`, `abstract`, `authors`, `status`,
`publishedAt`, `references`, `pdfUrl`, `externalUrl`, `relatedProjects`.

**Service** - `slug`, `title`, `summary`, `description`, `deliverables`,
`availabilityStatus`, `relatedProjects`.

**Simulation** - `slug`, `title`, `learningObjective`, `instructions`,
`demoUrl`, `safetyNotes`, `limitations`.

Validate content at build time where practical. Reject duplicate slugs,
malformed URLs and missing required fields. Do not store secrets or
private customer data in public content files.

------------------------------------------------------------------------

## 9. Component development workflow

Build shared components before duplicating page layouts.

### Foundation components

-   `Container`
-   `Section`
-   `Button`
-   `LinkButton`
-   `Badge`
-   `SectionHeading`
-   `Card`
-   `Icon`
-   `SkipToContent`

### Layout components

-   `SiteHeader`
-   `DesktopNavigation`
-   `MobileNavigation`
-   `SiteFooter`
-   `PageShell`

### Domain components

-   `ProjectCard`
-   `ProjectGrid`
-   `ProjectFilters`
-   `ProjectCaseStudy`
-   `PublicationCard`
-   `TeamMemberCard`
-   `ServiceCard`
-   `SimulationCard`
-   `ContactForm`

Component requirements: - Semantic HTML. - Typed props. - Keyboard
accessibility. - Responsive behavior. - Clear loading, empty and error
states where applicable. - No unnecessary client-side JavaScript. -
Avoid giant components and duplicated page-specific styles.

Use Server Components by default in Next.js. Add `"use client"` only for
components that require state, browser APIs or event handlers.

------------------------------------------------------------------------

## 10. Phased implementation sequence

### Phase 0 --- Discovery and content inventory

Tasks: - Confirm the official brand name and domain availability. -
Confirm logo and visual identity. - Inventory real projects, papers,
articles, demos and contributors. - Verify each item's ownership,
status, permissions and links. - Select the first three to four
strongest case studies. - Write accurate About and Solutions content.

**Exit criteria:** The team has enough verified content to build a
credible first release.

### Phase 1 --- Foundation and design system

Tasks: - Create Next.js project. - Configure TypeScript and linting. -
Set design tokens and typography. - Build responsive container and
section primitives. - Build buttons, cards, badges and navigation. - Add
metadata defaults and global layout.

**Exit criteria:** A responsive design foundation exists and is
consistent across sample pages.

### Phase 2 --- Homepage

Tasks: - Implement dark hero. - Add studio introduction. - Add three
capability pillars. - Add featured project cards. - Add research
highlights. - Add team preview. - Add collaboration CTA. - Build footer.

**Exit criteria:** A visitor can understand the studio and reach
projects or contact in a few interactions.

### Phase 3 --- Projects and case studies

Tasks: - Define and validate project schema. - Add verified project
records. - Build project listing. - Add useful category/status
filtering. - Build dynamic project detail route. - Add architecture
diagrams, screenshots and attribution. - Add related project links.

**Exit criteria:** Each featured project has a complete, honest case
study.

### Phase 4 --- Solutions, research and articles

Tasks: - Create service content and service cards. - Add service detail
pages as needed. - Create research listing and detail templates. - Add
article listing and article detail templates. - Add publication status
and references. - Add related-project relationships.

**Exit criteria:** Visitors can distinguish what the studio can deliver
from what it is researching.

### Phase 5 --- Team, simulations and contact

Tasks: - Build About and Team. - Obtain contributor approval for profile
content. - Add simulation listings and safe demo integrations. - Build
contact enquiry categories. - Implement server-side validation and spam
controls. - Add privacy notice and form success/error states.

**Exit criteria:** The site supports professional enquiries and clearly
presents contributors.

### Phase 6 --- Quality, security and SEO

Tasks: - Test mobile, tablet and desktop. - Test keyboard navigation and
screen-reader semantics. - Check contrast and reduced motion. - Optimize
images and fonts. - Add sitemap, robots and metadata. - Check canonical
URLs and social preview cards. - Review security headers and form
handling. - Run dependency and secret scans. - Test broken links and 404
handling.

**Exit criteria:** No critical accessibility, security, content or
navigation issues remain.

### Phase 7 --- Deployment and launch

Tasks: - Connect GitHub repository to hosting. - Configure environment
variables securely. - Configure custom domain and HTTPS. - Deploy
preview build. - Test production build. - Test contact form in
production. - Verify analytics and search indexing configuration. -
Publish launch announcement only after final review.

**Exit criteria:** Production site is reachable, secure, responsive and
contains no placeholder content.

### Phase 8 --- Ongoing improvement

-   Add new projects when they have sufficient documentation.
-   Publish research with accurate status and authorship.
-   Review dependencies and security alerts.
-   Monitor performance and accessibility.
-   Review enquiry quality and conversion.
-   Add CMS or contributor access only when justified.
-   Keep all claims, team roles and service availability current.

------------------------------------------------------------------------

## 11. Security requirements

The website represents a cybersecurity studio; its own security should
be demonstrable.

### Application security

-   Validate all user-controlled input on the server.
-   Use Zod or equivalent schema validation.
-   Rate-limit public form endpoints.
-   Add spam protection that does not create unnecessary accessibility
    barriers.
-   Encode output and avoid unsafe HTML rendering.
-   Use a restrictive Content Security Policy appropriate to actual
    scripts and embeds.
-   Set secure cookies if authentication is introduced.
-   Apply least privilege to hosting and repository access.
-   Keep dependencies updated and review security advisories.
-   Never expose API keys or private environment variables to browser
    code.
-   Avoid collecting sensitive personal, medical or customer information
    through general contact forms.
-   Define data retention and deletion practices.
-   Obtain consent and written authorization before publishing
    third-party work or running security tests.

### Security headers

Configure and test suitable: - Content-Security-Policy -
Strict-Transport-Security - X-Content-Type-Options - Referrer-Policy -
Permissions-Policy - Frame protections via CSP `frame-ancestors`

Do not copy a CSP blindly: test it against fonts, analytics, video
embeds and other resources actually used.

### Security testing

-   Dependency audit.
-   Secret scanning.
-   Form validation tests.
-   Access-control tests if accounts are added.
-   Basic security-header inspection.
-   Manual review of public data and uploaded assets.

------------------------------------------------------------------------

## 12. Accessibility and responsive design

Target WCAG 2.2 AA.

Checklist: - All functions work with keyboard only. - Focus indicators
are visible. - Text and interactive controls have sufficient contrast. -
Inputs have persistent labels and useful error messages. - Images have
meaningful alt text or are marked decorative. - Headings follow a
logical hierarchy. - Mobile navigation announces expanded/collapsed
state. - Dialogs and menus manage focus correctly. - Motion can be
reduced. - Touch targets are comfortably sized. - Do not communicate
status using colour alone.

Test at narrow mobile widths, common tablet widths and large desktop
displays. Test zoom and text resizing.

------------------------------------------------------------------------

## 13. SEO and performance

### SEO

-   Unique page titles and descriptions.
-   Semantic page headings.
-   Descriptive URLs and internal links.
-   Canonical URLs.
-   XML sitemap.
-   Correct robots directives.
-   Open Graph and social metadata.
-   Descriptive image alt text.
-   Structured data only when it accurately represents the page.
-   Search Console verification after domain setup.

Potential structured data types, when appropriate: - Organization. -
WebSite. - Article. - Person. - SoftwareApplication, only for actual
software products.

Do not add fake ratings, reviews, awards or company addresses.

### Core Web Vitals targets

  Metric   Good target
  -------- --------------------
  LCP      ≤ 2.5 seconds
  INP      ≤ 200 milliseconds
  CLS      ≤ 0.1

Optimize: - Image format, dimensions and responsive variants. - Font
loading and font subsets. - Client JavaScript and third-party scripts. -
Caching and static rendering. - Layout stability. - Heavy interactive
demos, which should load only when needed.

Use Lighthouse and PageSpeed Insights, and review real-user measurements
when traffic is sufficient.

------------------------------------------------------------------------

## 14. Testing and quality gates

Recommended tools: - ESLint for linting. - TypeScript compiler for type
checks. - Vitest for unit tests if needed. - Playwright for end-to-end
browser tests. - Lighthouse for performance audits. - axe or equivalent
for accessibility checks.

Before merging a feature, run the project's available checks, for
example:

``` bash
npm run lint
npx tsc --noEmit
npm run build
```

Add scripts to `package.json` as the project is configured. Do not
assume a script exists until it has been created.

### Essential end-to-end scenarios

1.  Homepage navigation works.
2.  Project listing loads and filters correctly.
3.  Every project card opens the correct detail page.
4.  Unknown slugs show a useful 404.
5.  Research and article links work.
6.  Mobile menu is keyboard accessible.
7.  Contact form validates input and handles errors.
8.  Contact submissions are not exposed publicly.
9.  Footer and social links are correct.
10. All important pages work at mobile and desktop sizes.

------------------------------------------------------------------------

## 15. Deployment workflow

Recommended deployment process:

1.  Push code to GitHub.
2.  Connect repository to Vercel or an equivalent Next.js-compatible
    host.
3.  Configure production environment variables in the hosting dashboard.
4.  Deploy a preview for review.
5.  Run smoke tests on the preview URL.
6.  Connect the approved custom domain.
7.  Verify HTTPS.
8.  Submit the sitemap to Google Search Console.
9.  Monitor logs, uptime, performance and contact delivery.

Use separate development, preview and production environments where
practical. Protect the production branch and require review for changes
that affect public content or security.

------------------------------------------------------------------------

## 16. Launch checklist

### Brand and content

-   [ ] Brand name, descriptor and tagline approved.
-   [ ] Domain and logo checked.
-   [ ] About and mission content verified.
-   [ ] Project ownership and contributors confirmed.
-   [ ] Project statuses and results verified.
-   [ ] Research publication statuses verified.
-   [ ] No invented metrics, clients or credentials.
-   [ ] No placeholder text or broken links.

### Product

-   [ ] Homepage complete.
-   [ ] Projects listing and detail pages complete.
-   [ ] Solutions page accurate.
-   [ ] Research and articles structured.
-   [ ] About and Team complete.
-   [ ] Contact flow tested.
-   [ ] Footer and legal pages present.
-   [ ] Mobile menu works.

### Quality

-   [ ] Responsive tests passed.
-   [ ] Keyboard and accessibility tests passed.
-   [ ] Contrast and reduced-motion checks passed.
-   [ ] Images optimized.
-   [ ] Metadata and sitemap verified.
-   [ ] Production build succeeds.
-   [ ] Core Web Vitals reviewed.

### Security and operations

-   [ ] HTTPS enabled.
-   [ ] Secrets are not committed.
-   [ ] Form validation and rate limiting configured.
-   [ ] Security headers tested.
-   [ ] Privacy and retention practices documented.
-   [ ] Dependencies reviewed.
-   [ ] Backup and recovery approach documented.
-   [ ] Production contact delivery verified.

------------------------------------------------------------------------

## 17. Suggested first-release scope

Do not attempt to build every future feature before launch.

### Must ship

-   Home.
-   Projects listing.
-   At least a few genuine, well-documented projects where available.
-   Reusable project detail template.
-   Solutions overview with honest availability labels.
-   About.
-   Team profiles for consenting contributors.
-   Contact.
-   Responsive hybrid design.
-   SEO, accessibility and security fundamentals.

### Can follow after launch

-   Research and article CMS.
-   Interactive simulations.
-   Admin dashboard.
-   Contributor accounts.
-   Advanced search.
-   AI assistant.
-   Customer portal.
-   Analytics dashboards.

The first release should be small enough to finish and polished enough
to earn trust.

------------------------------------------------------------------------

## 18. Definition of done

The Animephiliac website is ready for launch when:

1.  A first-time visitor can identify the studio's purpose quickly.
2.  A recruiter can inspect real projects and understand individual
    contributions.
3.  A potential customer can understand current capabilities and submit
    an enquiry.
4.  A research collaborator can find publications and technical work.
5.  The website works well on mobile and desktop.
6.  The site meets its accessibility, security and performance
    acceptance criteria.
7.  All published claims, project statuses and contributor credits are
    accurate.
8.  The production site is deployed with HTTPS, working navigation and a
    tested contact path.

**Final product principle:** Animephiliac should earn credibility
through the quality, transparency and evidence of its work --- not
through exaggerated claims.

------------------------------------------------------------------------

## 19. Official documentation

Use current official documentation during implementation:

-   Node.js: https://nodejs.org/docs/latest/api/
-   Next.js: https://nextjs.org/docs
-   React: https://react.dev/learn
-   TypeScript: https://www.typescriptlang.org/docs/
-   Tailwind CSS: https://tailwindcss.com/docs
-   MDN Web Docs: https://developer.mozilla.org/
-   WCAG 2.2: https://www.w3.org/TR/WCAG22/
-   Web Vitals: https://web.dev/articles/vitals
-   OWASP Top 10: https://owasp.org/www-project-top-ten/
-   Google Search Central: https://developers.google.com/search/docs
-   Vercel deployment: https://vercel.com/docs

**Document owner:** Animephiliac\
**Document type:** Main website build workflow\
**Status:** Approved project direction; implementation pending
