import { loadTranslations, setLocale, setRoute, translations } from '$lib/translations';
import type { SeoHeader } from '$lib/types/seo.js';

export const load = async ({ parent, params }) => {
  const locale = params.locale;
  const [{ seo }] = await Promise.all([parent(), setLocale(locale), loadTranslations(locale)]);

  const t: Record<string, string> = translations.get()[locale];

  return {
    locale,
    seo,
    translations: t
  };
};
