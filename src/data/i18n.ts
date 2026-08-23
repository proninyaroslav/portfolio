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
    },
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
      heroLead: "Разработчик ПО", heroAccent: "для полезных продуктов.",
      technologies: "Flutter · Android · iOS · Web · Backend",
      description: "Мобильные и веб-приложения с сопутствующими backend-системами.", development: "Коммерческая разработка и open-source проекты.",
      selectedWork: "Избранные проекты", about: "Обо мне", aboutTitle: "Создаю полезные продукты для mobile, web и backend.",
      aboutText: "Разработчик программного обеспечения для мобильных и веб-приложений. Опыт включает Flutter-приложения для Android и iOS, нативную Android-разработку, React-фронтенды, Node.js-бэкенды, карты, платежи, realtime-коммуникацию, Firebase и интеграции со сторонними сервисами.",
      areas: [["Mobile", "Flutter / Android / iOS"], ["Web", "React / TypeScript"], ["Backend", "Node.js / REST / WebSocket / Firebase"], ["Публикация", "Google Play / App Store / RuStore / Web"]],
    },
    project: {
      view: "Открыть проект", back: "← Все проекты", overview: "Обзор", role: "Роль", platforms: "Платформы", stack: "Стек", features: "Ключевые возможности", links: "Ссылки",
      preview: (title: string) => `Превью проекта ${title}`, screen: (title: string, index: number) => `Экран приложения ${title}, ${index}`,
    },
    footer: { contact: "Контакты", heading: "Давайте создадим", headingAccent: "что-то полезное.", builtWith: "Создано с Astro", copy: "Копировать", copied: "Скопировано" },
  },
} as const;

export function getCopy(locale: Locale) {
  return copy[locale];
}
