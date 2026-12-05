// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'fr'],
  defaultLocale: 'en',
  localePrefix: 'never'
});

export type AppLocale = (typeof routing.locales)[number];

export const appLocaleLabelKeys = {
  en: 'english',
  fr: 'french'
} satisfies Record<AppLocale, string>;

export function isAppLocale(locale: unknown): locale is AppLocale {
  return typeof locale === 'string' && routing.locales.some((supportedLocale) => supportedLocale === locale);
}
