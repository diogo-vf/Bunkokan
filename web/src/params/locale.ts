import type { Locale } from '$enums';
import { isLocale } from '$lib/translations';

export const match = (param: string): param is Locale => {
  return isLocale(param);
};
