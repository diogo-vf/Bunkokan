import type { Locale } from '$enums';

export type SeoHeader = {
  canonical: string;
  title: string;
  description: string;
  image: string;
  alternates?: SeoAlternate[];
};

export type SeoAlternate = {
  hreflang: Locale;
  href: string;
};
