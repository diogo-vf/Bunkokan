export const Locales = {
  EN: 'en',
  FR: 'fr'
} as const;

// types
export type Locale = (typeof Locales)[keyof typeof Locales];

// usage
export const LocalesKeys = invert(Locales);

// generic helper
function invert<T extends Record<string, string>>(obj: T) {
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [v, k])) as {
    [K in keyof T as T[K]]: K;
  };
}

export function getValues<T extends Record<string, string>>(obj: T) {
  return Object.values(obj) as (typeof obj)[keyof T][];
}
