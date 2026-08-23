export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  order?: number;
  subtitle?: string;
  description?: string;
  overview?: string;
  cover?: string;
  category?: string;
  year?: string;
  role?: string;
  platforms?: string[];
  stack?: string[];
  tags?: string[];
  keyFeatures?: string[];
  links?: ProjectLink[];
  images?: string[];
  featured?: boolean;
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

    return firstOrder - secondOrder || firstPath.localeCompare(secondPath);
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
