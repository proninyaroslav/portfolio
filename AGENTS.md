# Repository Guidelines

## Project Structure

This bilingual portfolio uses Astro, TypeScript, and scoped CSS. `src/pages/index.astro` handles language selection at the root. `src/pages/[locale]/` defines the `/en/` and `/ru/` home, project index, and project detail routes. Reusable UI lives in `src/components/`, and shared page shells live in `src/layouts/`.

Keep UI translations in `src/data/i18n.ts` and contact links in `src/data/site.ts`. Add one JSON file per project under `src/data/projects/`, following `01-libretorrent.json` as an example. Each project needs a unique `slug` and a `title`. Put Russian overrides in `locales.ru` and images in `public/projects/<slug>/`. Keep the JSON image paths aligned with the filenames.

## Build and Development Commands

Use Node.js 22 to match the GitHub Pages workflow.

- `npm ci` installs the dependencies from `package-lock.json`.
- `npm run dev` starts Astro’s local development server, usually at `http://localhost:4321`.
- `npm run check` runs Astro diagnostics and TypeScript checks.
- `npm run build` runs those checks and generates the static site in `dist/`.
- `npm run preview` serves the generated site locally after a build.

## Coding Style and Naming

Use two-space indentation, PascalCase for Astro components and layouts, and lowercase kebab-case for project slugs. Follow the surrounding file’s formatting and keep component styles scoped. For internal URLs built in code, follow the existing `import.meta.env.BASE_URL` handling so links work when GitHub Pages serves the site from a repository subpath.

## Testing Guidelines

The repository has no automated test suite or coverage threshold. Run `npm run build` before opening a pull request. Preview affected pages in both locales. For project changes, verify the listing, detail page, and gallery images. For navigation or layout changes, check the language switcher and mobile layout.

## Commits and Pull Requests

Use short, descriptive commit subjects, following examples such as `Add projects page` and `Fix translations`. In the pull request, summarize the change, list the checks you ran, and link any relevant issue. Include screenshots for visible changes.
