# Yaroslav Pronin — portfolio

Minimal static portfolio built with Astro, TypeScript and scoped CSS. It is designed to be simple to maintain: projects live in one typed data file and every project automatically receives a static URL.

## Requirements

- Node.js 20.3 or newer
- npm

## Local development

```bash
npm install
npm run dev
```

Open the local URL Astro prints (normally `http://localhost:4321`).

## Production build

```bash
npm run build
npm run preview
```

The generated static site is in `dist/`.

## Content to replace

- `src/data/site.ts` — GitHub, email and Telegram URLs; update the placeholder GitHub account before publishing.
- `src/data/projects.ts` — project metadata, links, tags and images. Only `slug` and `title` are required; add another object to the `projects` array to create another `/projects/<slug>` page.
- `public/projects/` — project images. Keep image paths in `src/data/projects.ts` aligned with the files.
- `astro.config.mjs` — production site URL (or pass it through `SITE_URL`).

## GitHub Pages

The included workflow builds a static Astro site and deploys `dist/` to GitHub Pages.

1. Push this repository to GitHub.
2. In **Settings → Pages**, choose **GitHub Actions** as the source.
3. In repository **Settings → Secrets and variables → Actions → Variables**, add `SITE_URL`:
   - project site: `https://<owner>.github.io/<repository>`
   - custom domain: `https://your-domain.example`
4. If publishing as a project site, the workflow automatically passes `BASE_PATH=/<repository>`. For a custom domain or `<owner>.github.io` root site, add an Actions variable `BASE_PATH` with the value `/`.
5. For a custom domain, add the domain under **Settings → Pages → Custom domain** after the first deployment. GitHub will manage the `CNAME` file.

The sitemap is generated during production builds from `SITE_URL`.
