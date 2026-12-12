import { en } from "./en";
import { id, type Dict } from "./id";

export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "id";

const dictionaries: Record<Locale, Dict> = { id, en };

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const getDictionary = (locale: Locale): Dict => dictionaries[locale];

export type { Dict };
