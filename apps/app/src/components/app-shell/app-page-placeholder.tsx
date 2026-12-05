// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import React from 'react';
import { useTranslations } from 'next-intl';
import styles from './app-shell.module.css';

export type AppPageTitle =
  | 'dashboard'
  | 'gpStudios'
  | 'technicalLessons'
  | 'certifications'
  | 'certificationVerifier'
  | 'publicProfile'
  | 'editProfile'
  | 'settings'
  | 'appearanceSettings'
  | 'notificationSettings';

export interface AppPagePlaceholderProps {
  title: AppPageTitle;
}

export const AppPagePlaceholder: React.FC<AppPagePlaceholderProps> = ({ title }) => {
  const t = useTranslations('Pages');

  return (
    <section aria-labelledby='page-title' className={styles['pagePlaceholder']}>
      <p className={styles['placeholderEyebrow']}>Graphical Playground</p>
      <h1 className={styles['placeholderTitle']} id='page-title'>
        {t(title)}
      </h1>
      <p className={styles['placeholderDescription']}>{t('comingSoon')}</p>
    </section>
  );
};
