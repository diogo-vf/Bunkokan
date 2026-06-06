import { defaultLocale, isLocale, loadTranslations, setLocale } from '$lib/translations';
import type { Handle, HandleServerError } from '@sveltejs/kit';

const resolveLanguage: Handle = async ({ event, resolve }) => {
  // locale from the URL (/{locale}/...)
  const localeParam = event.url.pathname.split('/')[1];
  const currentLocale = isLocale(localeParam) ? localeParam : defaultLocale;

  await setLocale(currentLocale);
  await loadTranslations(currentLocale);

  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('%lang%', currentLocale)
  });
};

export const handle = resolveLanguage;

export const handleError: HandleServerError = ({ error, event }) => {
  console.error(
    `[${new Date().toISOString()}] Unhandled error on ${event.request.method} ${event.url.pathname}`,
    error
  );
};
