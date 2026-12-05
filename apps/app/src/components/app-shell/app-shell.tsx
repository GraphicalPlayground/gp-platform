// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Sidebar, appSidebarItems } from '@/components';
import { LanguageSwitcher } from '@/components/navbar/language-switcher';
import styles from './app-shell.module.css';

export interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const t = useTranslations('Navbar');

  return (
    <div className={styles['page']}>
      <div className={styles['layout']}>
        <Sidebar
          defaultCollapsed
          footer={<LanguageSwitcher />}
          id='app-sidebar'
          items={appSidebarItems}
          navLabel={t('mainNavigation')}
        />

        <main className={styles['content']} id='main-content'>
          {children}
        </main>
      </div>
    </div>
  );
};
