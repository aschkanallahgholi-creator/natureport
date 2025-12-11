import 'server-only' // Installieren mit: npm install server-only

const dictionaries = {
  en: () => import('./dictionaries/en.json').then((module) => module.default),
  de: () => import('./dictionaries/de.json').then((module) => module.default),
}

// Typdefinition für die Keys (en oder de)
export const getDictionary = async (locale: string) => {
  // Fallback auf 'en', falls locale nicht existiert
  return dictionaries[locale as keyof typeof dictionaries]?.() ?? dictionaries.en();
}