export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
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

export const projects: Project[] = [
  {
    slug: 'libretorrent',
    title: 'LibreTorrent',
    subtitle: 'Open-source torrent client for Android',
    description:
      'A full-featured BitTorrent client for Android focused on privacy, flexibility and native platform integration.',
    overview:
      'A full-featured BitTorrent client for Android focused on privacy, flexibility and native platform integration.',
    cover: 'projects/libretorrent/libretorrent-light.png',
    images: [
      'projects/libretorrent/libretorrent-light.png',
      'projects/libretorrent/libretorrent-dark.png',
    ],
    category: 'Open Source',
    role: 'Original author / Android developer',
    platforms: ['Android'],
    stack: ['Kotlin', 'Android SDK', 'BitTorrent stack'],
    tags: ['Android', 'Kotlin', 'Open Source', 'BitTorrent'],
    keyFeatures: [
      'Torrent and magnet downloads',
      'File selection',
      'RSS',
      'Torrent statistics',
      'Peer and tracker information',
      'Filtering and sorting',
      'Light and dark themes',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/proninyaroslav/libretorrent' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=org.proninyaroslav.libretorrent' },
    ],
    featured: true,
  },
];

export const featuredProjects = projects.filter((project) => project.featured === true);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
