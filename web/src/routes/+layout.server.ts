import { defaultLocale, translations } from '$lib/translations';
import type { SeoHeader } from '$lib/types/seo.js';

export const load = async ({ url }) => {
  // +hooks.server.ts already set the locale + load translations
  const t: Record<string, string> = translations.get()[defaultLocale];

  const seo: SeoHeader = {
    title: `${t['page.error.meta.title']} • Bunkokan 文庫館`,
    canonical: `${url.origin}`,
    description: t['page.error.meta.description'],
    image: ''
  };

  return {
    locale: defaultLocale,
    seo,
    translations: t
  };
};
