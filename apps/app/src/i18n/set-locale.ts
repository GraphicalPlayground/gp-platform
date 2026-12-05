// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use server';

import { cookies } from 'next/headers';
import { isAppLocale } from './routing';

export async function setAppLocale(locale: string): Promise<void> {
  if (!isAppLocale(locale)) {
    throw new Error(`Unsupported app locale: ${locale}`);
  }

  const cookieStore = await cookies();

  cookieStore.set('NEXT_LOCALE', locale, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
    sameSite: 'lax',
    secure: process.env['NODE_ENV'] === 'production'
  });
}
