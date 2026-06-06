import { dev } from '$app/environment';
import { getValues, Locales, type Locale } from '$enums';
import i18n, { type Config } from 'sveltekit-i18n';

export const defaultLocale: Locale = 'en';
export const supportedLocales = getValues(Locales);

export const config: Config<{
  //this attributes are used only for TS warnings...
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value?: any;
}> = {
  initLocale: defaultLocale,
  fallbackLocale: defaultLocale,
  cache: dev ? 0 : undefined, //no cache in dev
  log: {
    level: dev ? 'warn' : 'error'
  },
  translations: {},
  loaders: [
    ...supportedLocales.map((locale) => ({
      locale,
      key: 'languages',
      routes: undefined,
      loader: async () => (await import(`./${locale}/languages.json`)).default
    })),
    // Error page
    ...supportedLocales.map((locale) => ({
      locale,
      key: 'page.error',
      routes: undefined,
      loader: async () => (await import(`./${locale}/pages/error.json`)).default
    }))
  ]
};

export const {
  t,
  locale,
  locales,
  loading,
  addTranslations,
  loadTranslations,
  translations,
  setRoute,
  setLocale
} = new i18n(config);

export const isLocale = (param: string): param is Locale => {
  return (supportedLocales as readonly string[]).includes(param);
};

export const isValidLocale = (locale: string): locale is Locale => {
  return isLocale(locale.toLowerCase());
};
