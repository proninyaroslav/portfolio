export const locales = ["en", "ru"] as const;
export type Locale = (typeof locales)[number];
export const localeStorageKey = "portfolio-locale";

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "ru";
}

export const copy = {
  en: {
    name: "Yaroslav Pronin",
    navigation: { projects: "Projects", about: "About", github: "GitHub", contact: "Contact" },
    home: {
      heroLead: "Software developer", heroAccent: "for useful products.",
      technologies: "Flutter · Android · iOS · Web · Backend",
      description: "Mobile and web applications with related backend systems.", development: "Commercial and open-source development.",
      selectedWork: "Selected work", about: "About", aboutTitle: "Building useful products across mobile, web and backend.",
      aboutText: "Software developer focused on mobile and web applications. Experience includes Flutter apps for Android and iOS, native Android development, React frontends, Node.js backends, maps, payments, realtime communication, Firebase and third-party integrations.",
      areas: [["Mobile", "Flutter / Android / iOS"], ["Web", "React / TypeScript"], ["Backend", "Node.js / REST / WebSocket / Firebase"], ["Release", "Google Play / App Store / RuStore / Web"]],
      allProjects: "All projects",
    },
    projects: { eyebrow: "Projects", title: "Selected work and other projects.", list: "All projects", description: "A selection of mobile, web and backend work." },
    project: {
      view: "View project", back: "← All projects", overview: "Overview", role: "Role", platforms: "Platforms", stack: "Stack", features: "Key features", links: "Links",
      preview: (title: string) => `${title} project preview`, screen: (title: string, index: number) => `${title} application screen ${index}`,
    },
    footer: { contact: "Contact", heading: "Let’s make something", headingAccent: "useful.", builtWith: "Built with Astro", copy: "Copy", copied: "Copied" },
  },
  ru: {
    name: "Ярослав Пронин",
    navigation: { projects: "Проекты", about: "Обо мне", github: "GitHub", contact: "Контакты" },
    home: {
      heroLead: "Разработка мобильных", heroAccent: "и веб-приложений.",
      technologies: "Flutter · Android · iOS · Web · Backend",
      description: "Мобильная, веб- и серверная разработка.", development: "Коммерческие и open-source проекты.",
      selectedWork: "Избранные проекты", about: "Обо мне", aboutTitle: "Разрабатываю продукт целиком — от приложения до серверной части.",
      aboutText: "Занимаюсь разработкой мобильных и веб-приложений: Flutter для Android и iOS, нативный Android, React-фронтенд и Node.js-бэкенд. Работаю с картами, платежами, realtime-коммуникацией, Firebase и интеграциями со сторонними сервисами.",
      areas: [["Mobile", "Flutter / Android / iOS"], ["Web", "React / TypeScript"], ["Backend", "Node.js / REST / WebSocket / Firebase"], ["Публикация", "Google Play / App Store / RuStore / Web"]],
      allProjects: "Все проекты",
    },
    projects: { eyebrow: "Проекты", title: "Избранные и другие работы.", list: "Все проекты", description: "Мобильные, веб- и серверные проекты." },
    project: {
      view: "Открыть проект", back: "← Все проекты", overview: "Обзор", role: "Роль", platforms: "Платформы", stack: "Стек", features: "Ключевые возможности", links: "Ссылки",
      preview: (title: string) => `Превью проекта ${title}`, screen: (title: string, index: number) => `Экран приложения ${title}, ${index}`,
    },
    footer: { contact: "Контакты", heading: "Давайте обсудим", headingAccent: "ваш проект.", builtWith: "Создано с Astro", copy: "Копировать", copied: "Скопировано" },
  },
} as const;

export function getCopy(locale: Locale) {
  return copy[locale];
}
