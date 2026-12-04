# Vo Dinh Thang – Portfolio

Personal freelance portfolio of **Võ Đình Thắng**, Full-Stack Developer (React · Next.js · TypeScript · Node.js · PostgreSQL).

Built with **Next.js (App Router) + TypeScript + CSS Modules**, exported as a fully static bilingual site (`/` in English, `/vi/` in Vietnamese).

## Highlights

- **Bilingual static export** – `next build` outputs plain HTML/CSS/JS to `out/` with dedicated English (`/`) and Vietnamese (`/vi/`) routes, so it can be hosted anywhere (Vercel, GitHub Pages, Netlify).
- **Accessible by default** – semantic landmarks, skip link, visible focus styles, keyboard-friendly mobile menu (`Escape` to close and restore focus), `prefers-reduced-motion` support.
- **SEO ready** – localized page metadata, Open Graph + Twitter cards, `hreflang` alternates, `Person` JSON-LD structured data, generated `sitemap.xml` and `robots.txt`.
- **Static-friendly contact form** – builds a formatted enquiry in WhatsApp or the visitor's email client with zero backend or data storage.
- **Tested** – Playwright end-to-end tests on desktop and mobile viewports.
- **CI** – GitHub Actions runs lint, type check, build and E2E tests on every push and pull request.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site into `out/` |
| `npm run preview` | Serve `out/` locally on port 4173 |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler |
| `npm run test:e2e` | Run Playwright tests (run `npm run build` first) |

First time running tests locally: `npx playwright install chromium`.

## Editing content

- Shared facts (name, contact links, companies, tech stack) live in [`src/data/profile.ts`](src/data/profile.ts).
- Localized copy lives in [`src/content/en.ts`](src/content/en.ts) and [`src/content/vi.ts`](src/content/vi.ts), typed by [`src/content/types.ts`](src/content/types.ts).
- Deployment URL and base-path helpers live in [`src/data/site.ts`](src/data/site.ts).

## Deploying

### Vercel (recommended)

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repo. The defaults work as-is.
3. Under **Settings → Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to your final URL (e.g. `https://thang-vo-dinh.vercel.app`) so the sitemap and metadata use the right domain, then redeploy.

### GitHub Pages

Build with the repository name as the base path, then publish the `out/` folder:

```bash
NEXT_PUBLIC_BASE_PATH=/<repo-name> NEXT_PUBLIC_SITE_URL=https://<username>.github.io/<repo-name> npm run build
```

If the repository is named `<username>.github.io`, leave `NEXT_PUBLIC_BASE_PATH` empty.

## Project structure

```
src/
  app/
    (en)/       English root layout and `/` page
    (vi)/       Vietnamese root layout and `/vi/` page
    globals.css, icon.svg, robots.ts, sitemap.ts
  components/   Shared shell, section components and CSS Modules
  content/      Typed English & Vietnamese copy (`en.ts`, `vi.ts`, `types.ts`)
  data/         `profile.ts` (shared facts) and `site.ts` (URL settings)
e2e/            Playwright tests
public/         Static assets (`opengraph-image.png`, `.nojekyll`, PDFs)
```
