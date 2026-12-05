// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React, { useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { appLocaleLabelKeys, isAppLocale, routing } from '@/i18n/routing';
import { setAppLocale } from '@/i18n/set-locale';
import styles from './navbar.module.css';

export const LanguageSwitcher: React.FC = () => {
  const locale = useLocale();
  const t = useTranslations('LanguageSwitcher');
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.currentTarget.value;

    if (!isAppLocale(nextLocale)) {
      throw new Error(`Unsupported app locale: ${nextLocale}`);
    }

    startTransition(async () => {
      await setAppLocale(nextLocale);
      router.refresh();
    });
  };

  return (
    <select
      aria-label={t('label')}
      className={styles['language-select']}
      disabled={isPending}
      value={locale}
      onChange={handleChange}
    >
      {routing.locales.map((supportedLocale) => (
        <option key={supportedLocale} value={supportedLocale}>
          {t(appLocaleLabelKeys[supportedLocale])}
        </option>
      ))}
    </select>
  );
};
