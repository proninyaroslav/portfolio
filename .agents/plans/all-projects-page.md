# All projects page

## Goal

Add statically generated, localized catalogue pages at `/en/projects` and
`/ru/projects`. They show every build-time JSON project in a compact,
two-column editorial grid, while the homepage remains the curated
`featured === true` presentation. Keep the existing light/dark variables,
locale persistence, GitHub Pages base-path support, and optional-field
behavior. Do not add pagination, filtering, search, a carousel, or a new
runtime data source.

## Repository Findings

- `src/data/projects.ts` eagerly reads `src/data/projects/*.json`, validates
  `slug`/`title`, and exports ordered `projects`, `featuredProjects`, and
  `localizeProject()`. `featuredProjects` is already the homepage source.
- `src/pages/[locale]/index.astro` maps `featuredProjects` through
  `localizeProject()` and renders the large horizontal `ProjectCard`.
- `src/pages/[locale]/projects/[slug].astro` generates every localized detail
  route. `BaseLayout` takes a locale-neutral `path` and creates language,
  canonical, and reciprocal `hreflang` tags.
- `Header.astro` receives that same path. Its language links therefore already
  preserve `/projects` once the page passes `path="/projects"`; its inline
  handler alone writes the `portfolio-locale` preference.
- The shared `.shell` is capped at `1200px`; semantic variables, focus styles,
  and automatic dark mode are global in `BaseLayout.astro`.
- Existing `ProjectCard.astro` is deliberately a large two-column featured
  treatment. The catalogue needs a separate compact component instead of
  changing that homepage composition.

## Decisions & Contracts

- Add `src/pages/[locale]/projects/index.astro` with `getStaticPaths()` over
  `locales`, then use `projects.map(localizeProject)` for its data. Astro will
  emit `/en/projects/` and `/ru/projects/` as static pages; the configured
  `BASE_PATH` remains the single source for all URL prefixes.
- Change the data-layer order once for all consumers: ascending numeric
  `order` (missing values last), then descending numeric `year`, then canonical
  `title` ascending, then JSON path as a deterministic final tie-breaker.
  Invalid or absent years rank below numeric years. `featured` never changes
  sort position.
- Create a `ProjectGridCard` with one block-level project link per card. It
  derives its localized URL from `locale` and `import.meta.env.BASE_URL`; do
  not nest an image link and a text link. Its visible "View project" text is
  an element within that single link.
- The grid card shows `category · year` only when present; then title,
  subtitle/description only when present, followed by at most four preview
  technologies. Prefer `tags` when supplied, otherwise use `stack`; full
  `stack` remains on the detail page. It must render valid, intentional
  text-only cards when `cover` is absent.
- Covered cards use a uniform 2935:1979 visual area, matching the current
  LibreTorrent screenshots, with `object-fit: contain` so the image is never
  distorted or aggressively cropped. Text-only cards omit the image frame
  entirely and begin with their content, rather than showing a placeholder.
- Add page-specific EN/RU copy for the short heading/description, list label,
  and homepage `All projects` link. Build SEO title and description with the
  localized copy plus `copy.name`.
- Header `Projects/Проекты` goes to the localized catalogue, and project-detail
  "All projects" back navigation goes there too. Home anchors keep their
  existing behavior for About/Contact and the homepage itself.

## Execution Steps

### 1. Finalize project-list ordering and localized copy

- **Scope** — Make ordering satisfy the catalogue contract and add all UI/SEO
  strings without altering project JSON content.
- **Files** — `src/data/projects.ts`, `src/data/i18n.ts`.
- **Pattern** — Preserve the eager `import.meta.glob` loader, data validation,
  and `getCopy(locale)` shape.
- **Changes** — Replace the existing filename-only fallback ordering with the
  settled comparator. Add typed EN/RU page copy and the homepage link label;
  reuse `project.view` for the grid CTA.
- **Edge cases / assumptions** — Treat `year` as a numeric calendar year only
  for the fallback comparator; absent/non-numeric values compare after valid
  years. Canonical English `title` is the deterministic tie-breaker, so EN/RU
  grids preserve the same project order.
- **Validation** — Add/adjust a small data-level test only if the repository
  introduces a test convention; otherwise verify with a temporary, uncommitted
  set of differently ordered JSON fixtures or a focused import check, then
  remove fixtures. `npm run build` must still pass.
- **Dependencies** — None.
- **Suggested executor** — Luna, mechanical typed data and copy change.

### 2. Implement the compact reusable catalogue card

- **Scope** — Add a responsive project grid item that complements, rather than
  replaces, the homepage `ProjectCard`.
- **Files** — Add `src/components/ProjectGridCard.astro`.
- **Pattern** — Reuse `ProjectCard.astro` URL/base handling, `getCopy(locale)`
  preview alt text, scoped CSS, semantic variables, existing underline-link and
  focus conventions.
- **Changes** — Render a single accessible anchor wrapping cover/content;
  conditionally render every optional datum; select `tags` or fallback `stack`,
  truncated to four values. Implement cover and text-only variants, desktop
  visual states, and a minimal hover treatment using existing colors.
- **Edge cases / assumptions** — Do not insert empty headings, dividers,
  placeholders, or `N/A` text. `img` loads lazily and uses the localized title
  preview alt. With no cover, the card has no reserved media height. Covers
  retain their content (`contain`) within the consistent 2935/1979 box.
- **Validation** — `astro check`; manually inspect a normal localized project,
  a project containing only title/stack, and a no-cover project fixture without
  committing fixture data.
- **Dependencies** — Step 1 for localized labels.
- **Suggested executor** — Luna, isolated component implementation.

### 3. Add the static catalogue route and integrate navigation

- **Scope** — Expose the full project grid at both locale paths and connect it
  from all existing navigation surfaces.
- **Files** — Add `src/pages/[locale]/projects/index.astro`; modify
  `src/pages/[locale]/index.astro`, `src/components/Header.astro`, and
  `src/layouts/ProjectLayout.astro`.
- **Pattern** — Mirror `getStaticPaths()` and locale guard from the existing
  project-detail route; use `BaseLayout` with `path="/projects"`.
- **Changes** — Render a concise editorial heading and all localized
  `projects` in a two-column CSS grid capped by `.shell`, collapsing to one
  column before card content becomes cramped. Add the subtle homepage all-
  projects text link immediately after featured cards. Point header navigation
  and project-detail back link to `${base}${locale}/projects`.
- **Edge cases / assumptions** — Do not filter by `featured` on the catalogue;
  no project count limit or separate featured grouping. Preserve existing home
  anchors and do not add a special active-state design. The route's exact
  locale-neutral `path` is `/projects`, which makes existing language links
  switch `/en/projects` ↔ `/ru/projects` and preserves stored preference only
  on an intentional language click.
- **Validation** — Build output contains EN/RU catalogue pages and existing
  EN/RU detail/home pages. Inspect generated links under a non-root
  `BASE_PATH` build for header, language switcher, homepage CTA, card URLs,
  back link, canonical, and `hreflang` URLs.
- **Dependencies** — Steps 1–2.
- **Suggested executor** — Terra, because it integrates routes, shared
  navigation, SEO metadata, and all existing locale contracts.

### 4. Validate rendered responsive and accessibility behavior

- **Scope** — Confirm the completed pages meet static, visual, localization,
  and optional-content requirements without expanding functionality.
- **Files** — No planned source changes; touch only if validation exposes a
  concrete defect in Steps 1–3.
- **Pattern** — Use Astro's static build and browser/device-size inspection;
  retain dependency-free client behavior.
- **Changes** — Check EN and RU paths in light and system-dark modes; inspect
  widths 360px, 390px, 430px, tablet, desktop, and a wide viewport. Keyboard-
  navigate cards and language links; confirm one focusable project link per
  card and no nested interactive controls.
- **Edge cases / assumptions** — Include at least one `featured: false`
  project and temporary optional-field/no-cover cases if the repository still
  only has the current LibreTorrent entry. Remove all temporary validation data
  before handoff.
- **Validation** — `npm run build`, a `BASE_PATH=/portfolio npm run build`
  check, `git diff --check`, and final `git diff` review. Report visual checks
  separately from static-build evidence.
- **Dependencies** — Step 3.
- **Suggested executor** — Luna, focused verification and mechanical fixes.

## Final Validation

- Confirm `/en/projects/` and `/ru/projects/` are emitted, with localized
  title, description, `lang`, canonical, and reciprocal `hreflang`.
- Confirm the homepage still lists only `featured === true`, while the new page
  lists all projects in deterministic data order.
- Confirm cards keep aspect ratio without distortion/cropping, text-only cards
  remain intentional, and optional metadata leaves no empty UI.
- Confirm EN/RU switching remains on the catalogue path and only explicit
  switcher clicks write `portfolio-locale`.
- Pass `npm run build`, non-root `BASE_PATH` build, and `git diff --check`.

## Open Questions / Risks

- The checkout currently has only LibreTorrent. Full multi-card ordering and
  no-cover/partial-field rendering must be demonstrated with temporary local
  fixtures or when additional project JSON files are added; production data is
  intentionally not fabricated for this feature.
- There is no browser-test harness. Responsive, dark-mode, and keyboard
  results require manual browser verification; a successful Astro build alone
  does not prove those visual behaviors.
