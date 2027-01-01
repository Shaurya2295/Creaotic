import type { docsLocales } from '#docs/locales/docs.ts'

/** What the site header and footer say, in each docs locale. */
export interface SiteMessages {
  tagline: string
  product: string
  openApp: string
  download: string
  cloud: string
  resources: string
  docs: string
  sdk: string
  legal: string
  terms: string
  privacy: string
  security: string
  reportAbuse: string
  /** `{year}` is replaced. */
  copyright: string
  license: string
  /** The header's theme button, named for what it switches to. */
  lightTheme: string
  darkTheme: string
  /** The header's GitHub button; `{stars}` is replaced. */
  githubStars: string
  /** The sidebar's choice of the keyboard whose shortcuts pages show. */
  shortcuts: string
  automatic: string
  /** The banner above the header that asks for donations, its link, and its close button. */
  supportBanner: string
  supportLink: string
  dismiss: string
  /** The footer's link to the donation page. */
  donate: string
}

const en: SiteMessages = {
  tagline: 'The open-source design editor. Open your Figma files, own your work.',
  product: 'Product',
  openApp: 'Open the app',
  download: 'Download',
  cloud: 'Loop Cloud',
  resources: 'Resources',
  docs: 'Docs',
  sdk: 'SDK',
  legal: 'Legal',
  terms: 'Terms of service',
  privacy: 'Privacy policy',
  security: 'Security',
  reportAbuse: 'Report abuse',
  copyright: '© {year} Loop',
  license: 'Released under the MIT License.',
  lightTheme: 'Switch to light theme',
  darkTheme: 'Switch to dark theme',
  githubStars: 'Loop on GitHub, {stars} stars',
  shortcuts: 'Shortcuts',
  automatic: 'Automatic',
  supportBanner: 'Loop is independent and funded by its users.',
  supportLink: 'Help keep development going',
  dismiss: 'Dismiss',
  donate: 'Donate'
}

const de: SiteMessages = {
  tagline: 'Der Open-Source-Design-Editor. Öffne deine Figma-Dateien, behalte deine Arbeit.',
  product: 'Produkt',
  openApp: 'App öffnen',
  download: 'Herunterladen',
  cloud: 'Loop Cloud',
  resources: 'Ressourcen',
  docs: 'Dokumentation',
  sdk: 'SDK',
  legal: 'Rechtliches',
  terms: 'Nutzungsbedingungen',
  privacy: 'Datenschutzerklärung',
  security: 'Sicherheit',
  reportAbuse: 'Missbrauch melden',
  copyright: '© {year} Loop',
  license: 'Veröffentlicht unter der MIT-Lizenz.',
  lightTheme: 'Zum hellen Design wechseln',
  darkTheme: 'Zum dunklen Design wechseln',
  githubStars: 'Loop auf GitHub, {stars} Sterne',
  shortcuts: 'Tastenkürzel',
  automatic: 'Automatisch',
  supportBanner: 'Loop ist unabhängig und lebt von Spenden.',
  supportLink: 'Jetzt unterstützen',
  dismiss: 'Schließen',
  donate: 'Spenden'
}

const es: SiteMessages = {
  tagline: 'El editor de diseño de código abierto. Abre tus archivos de Figma, tu trabajo es tuyo.',
  product: 'Producto',
  openApp: 'Abrir la app',
  download: 'Descargar',
  cloud: 'Loop Cloud',
  resources: 'Recursos',
  docs: 'Documentación',
  sdk: 'SDK',
  legal: 'Legal',
  terms: 'Términos del servicio',
  privacy: 'Política de privacidad',
  security: 'Seguridad',
  reportAbuse: 'Denunciar abusos',
  copyright: '© {year} Loop',
  license: 'Publicado bajo la licencia MIT.',
  lightTheme: 'Cambiar al tema claro',
  darkTheme: 'Cambiar al tema oscuro',
  githubStars: 'Loop en GitHub, {stars} estrellas',
  shortcuts: 'Atajos',
  automatic: 'Automático',
  supportBanner: 'Loop es independiente y vive de donaciones.',
  supportLink: 'Apoya el proyecto',
  dismiss: 'Cerrar',
  donate: 'Donar'
}

const fr: SiteMessages = {
  tagline: 'L’éditeur de design open source. Ouvrez vos fichiers Figma, gardez votre travail.',
  product: 'Produit',
  openApp: 'Ouvrir l’app',
  download: 'Télécharger',
  cloud: 'Loop Cloud',
  resources: 'Ressources',
  docs: 'Documentation',
  sdk: 'SDK',
  legal: 'Mentions légales',
  terms: 'Conditions d’utilisation',
  privacy: 'Politique de confidentialité',
  security: 'Sécurité',
  reportAbuse: 'Signaler un abus',
  copyright: '© {year} Loop',
  license: 'Publié sous licence MIT.',
  lightTheme: 'Passer au thème clair',
  darkTheme: 'Passer au thème sombre',
  githubStars: 'Loop sur GitHub, {stars} étoiles',
  shortcuts: 'Raccourcis',
  automatic: 'Automatique',
  supportBanner: 'Loop est indépendant et vit de vos dons.',
  supportLink: 'Soutenir le projet',
  dismiss: 'Fermer',
  donate: 'Faire un don'
}

const it: SiteMessages = {
  tagline: 'L’editor di design open source. Apri i tuoi file Figma, il tuo lavoro resta tuo.',
  product: 'Prodotto',
  openApp: 'Apri l’app',
  download: 'Scarica',
  cloud: 'Loop Cloud',
  resources: 'Risorse',
  docs: 'Documentazione',
  sdk: 'SDK',
  legal: 'Note legali',
  terms: 'Termini di servizio',
  privacy: 'Informativa sulla privacy',
  security: 'Sicurezza',
  reportAbuse: 'Segnala un abuso',
  copyright: '© {year} Loop',
  license: 'Rilasciato con licenza MIT.',
  lightTheme: 'Passa al tema chiaro',
  darkTheme: 'Passa al tema scuro',
  githubStars: 'Loop su GitHub, {stars} stelle',
  shortcuts: 'Scorciatoie',
  automatic: 'Automatico',
  supportBanner: 'Loop è indipendente e vive di donazioni.',
  supportLink: 'Sostieni il progetto',
  dismiss: 'Chiudi',
  donate: 'Dona'
}

const pl: SiteMessages = {
  tagline: 'Edytor projektów open source. Otwieraj pliki Figmy, Twoja praca należy do Ciebie.',
  product: 'Produkt',
  openApp: 'Otwórz aplikację',
  download: 'Pobierz',
  cloud: 'Loop Cloud',
  resources: 'Zasoby',
  docs: 'Dokumentacja',
  sdk: 'SDK',
  legal: 'Informacje prawne',
  terms: 'Warunki korzystania',
  privacy: 'Polityka prywatności',
  security: 'Bezpieczeństwo',
  reportAbuse: 'Zgłoś nadużycie',
  copyright: '© {year} Loop',
  license: 'Udostępniono na licencji MIT.',
  lightTheme: 'Przełącz na jasny motyw',
  darkTheme: 'Przełącz na ciemny motyw',
  githubStars: 'Loop na GitHubie, gwiazdki: {stars}',
  shortcuts: 'Skróty',
  automatic: 'Automatycznie',
  supportBanner: 'Loop jest niezależny i utrzymuje się z darowizn.',
  supportLink: 'Wesprzyj projekt',
  dismiss: 'Zamknij',
  donate: 'Wesprzyj'
}

const ru: SiteMessages = {
  tagline: 'Редактор дизайна с открытым кодом. Открывайте файлы Figma, ваша работа остаётся вашей.',
  product: 'Продукт',
  openApp: 'Открыть приложение',
  download: 'Скачать',
  cloud: 'Loop Cloud',
  resources: 'Ресурсы',
  docs: 'Документация',
  sdk: 'SDK',
  legal: 'Правовая информация',
  terms: 'Условия использования',
  privacy: 'Политика конфиденциальности',
  security: 'Безопасность',
  reportAbuse: 'Сообщить о нарушении',
  copyright: '© {year} Loop',
  license: 'Распространяется по лицензии MIT.',
  lightTheme: 'Включить светлую тему',
  darkTheme: 'Включить тёмную тему',
  githubStars: 'Loop на GitHub, звёзд: {stars}',
  shortcuts: 'Сочетания клавиш',
  automatic: 'Автоматически',
  supportBanner: 'Loop независим и существует на пожертвования.',
  supportLink: 'Поддержать проект',
  dismiss: 'Закрыть',
  donate: 'Поддержать'
}

/** Keyed by the docs locale index, as `useData().localeIndex` gives it; `root` is English. */
export const SITE_MESSAGES: Record<keyof typeof docsLocales, SiteMessages> = {
  root: en,
  de,
  es,
  fr,
  it,
  pl,
  ru
}
