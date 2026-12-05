// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { cookies } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';
import { isAppLocale, routing } from './routing';

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get('NEXT_LOCALE')?.value;
  const locale = isAppLocale(localeCookie) ? localeCookie : routing.defaultLocale;
  const messages =
    locale === 'fr' ? (await import('./messages/fr.json')).default : (await import('./messages/en.json')).default;

  return { locale, messages };
});
