export type ProjectLink = {
  label: string;
  href: string;
};

import type { Locale } from "./i18n";

export type ProjectContent = {
  title?: string;
  subtitle?: string;
  description?: string;
  overview?: string;
  category?: string;
  role?: string;
  platforms?: string[];
  stack?: string[];
  tags?: string[];
  keyFeatures?: string[];
  links?: ProjectLink[];
};

export type Project = ProjectContent & {
  slug: string;
  title: string;
  order?: number;
  cover?: string;
  year?: string;
  images?: string[];
  featured?: boolean;
  locales?: Partial<Record<Locale, ProjectContent>>;
};

const projectFiles = import.meta.glob('./projects/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Project>;

const seenSlugs = new Set<string>();

export const projects = Object.entries(projectFiles)
  .sort(([firstPath, firstProject], [secondPath, secondProject]) => {
    const firstOrder = firstProject.order ?? Number.POSITIVE_INFINITY;
    const secondOrder = secondProject.order ?? Number.POSITIVE_INFINITY;
    const firstYear = Number.parseInt(firstProject.year ?? "", 10);
    const secondYear = Number.parseInt(secondProject.year ?? "", 10);
    const normalizedFirstYear = Number.isFinite(firstYear)
      ? firstYear
      : Number.NEGATIVE_INFINITY;
    const normalizedSecondYear = Number.isFinite(secondYear)
      ? secondYear
      : Number.NEGATIVE_INFINITY;

    return (
      firstOrder - secondOrder ||
      normalizedSecondYear - normalizedFirstYear ||
      firstProject.title.localeCompare(secondProject.title) ||
      firstPath.localeCompare(secondPath)
    );
  })
  .map(([filePath, project]) => {
    if (!project.slug || !project.title) {
      throw new Error(`Project file ${filePath} must include both slug and title.`);
    }

    if (seenSlugs.has(project.slug)) {
      throw new Error(`Duplicate project slug: ${project.slug}.`);
    }

    seenSlugs.add(project.slug);
    return project;
  });

export const featuredProjects = projects.filter((project) => project.featured === true);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function localizeProject(project: Project, locale: Locale): Project {
  return { ...project, ...project.locales?.[locale] };
}
