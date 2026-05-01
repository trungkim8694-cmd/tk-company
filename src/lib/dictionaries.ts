import 'server-only';

const dictionaries = {
  ja: () => import('@/dictionaries/ja.json').then((module) => module.default),
  en: () => import('@/dictionaries/en.json').then((module) => module.default),
  vi: () => import('@/dictionaries/vi.json').then((module) => module.default),
  zh: () => import('@/dictionaries/zh.json').then((module) => module.default),
};

export const getDictionary = async (locale: string) => {
  // Check if locale is valid, else fallback to 'ja'
  const lang = Object.keys(dictionaries).includes(locale) ? locale : 'ja';
  // @ts-ignore
  return dictionaries[lang]();
};
