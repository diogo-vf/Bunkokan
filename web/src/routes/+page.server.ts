import { dev } from '$app/environment';
import type { Locale } from '$enums';
import { defaultLocale, isValidLocale } from '$lib/translations';
import { redirect } from '@sveltejs/kit';

const getNavLocale = (request: Request): Locale => {
  if (dev) return defaultLocale;

  const acceptLanguageHeader = request.headers.get('accept-language') || '';
  // Attempt to match the language code with optional region code
  let match = acceptLanguageHeader.match(/^[a-z]{2}/i);
  // If no match is found, try to match just the language code
  if (!match) {
    match = acceptLanguageHeader.match(/^[a-z]+/i);
  }
  if (!match) return defaultLocale;

  const locale = match[0];

  // If a match is found, use it as the locale, otherwise fall back to the default locale
  return isValidLocale(locale) ? locale : defaultLocale;
};

export const load = async ({ request }) => {
  const locale = getNavLocale(request);
  throw redirect(302, `/${locale}`);
};
