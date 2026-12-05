// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import clsx from 'clsx';
import styles from './sidebar.module.css';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import { AppRoutes } from '@/config/app-routes';
import { SidebarItem } from './sidebar-item.tsx';
import type { SidebarNavItem } from './sidebar-item.tsx';

/**
 * @brief Props for the Sidebar component.
 *
 * Uncontrolled by default (`defaultCollapsed`). Pass `collapsed` and `onCollapsedChange`
 * to control it from the layout, for example to share the state with the Navbar.
 */
export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  items: SidebarNavItem[];
  footer?: React.ReactNode;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  mobileOpen?: boolean;
  onNavigate?: () => void;
  userLabel?: string;
  navLabel?: string;
}

/**
 * @brief The Sidebar component renders the main navigation of the application: toggle, logo, entries and current user.
 */
export const Sidebar: React.FC<SidebarProps> = ({
  items,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  mobileOpen = false,
  onNavigate,
  userLabel,
  navLabel,
  footer,
  className,
  ...rest
}) => {
  const t = useTranslations('Navbar');
  const sidebarT = useTranslations('Sidebar');
  const [internalCollapsed, setInternalCollapsed] = React.useState<boolean>(defaultCollapsed);
  const isCollapsed = collapsed ?? internalCollapsed;
  const toggleLabel = isCollapsed ? sidebarT('expandSidebar') : sidebarT('collapseSidebar');

  const handleToggle = (): void => {
    const next = !isCollapsed;

    if (collapsed === undefined) {
      setInternalCollapsed(next);
    }

    onCollapsedChange?.(next);
  };

  return (
    <aside
      className={clsx(
        styles['sidebar'],
        isCollapsed && styles['collapsed'],
        mobileOpen && styles['mobile-open'],
        className
      )}
      {...rest}
    >
      <div className={styles['header']}>
        <button
          aria-expanded={!isCollapsed}
          aria-label={toggleLabel}
          className={styles['toggle']}
          title={toggleLabel}
          type='button'
          onClick={handleToggle}
        >
          <span aria-hidden>{'\u2630'}</span>
        </button>

        <Link
          aria-hidden={isCollapsed}
          aria-label={t('homeLink')}
          className={styles['logo']}
          href={AppRoutes.home}
          tabIndex={isCollapsed ? -1 : undefined}
        >
          GP
        </Link>
      </div>

      <nav aria-label={navLabel ?? t('mainNavigation')} className={styles['nav']}>
        <ul className={styles['list']}>
          {items.map((item) => (
            <React.Fragment key={item.id}>
              {!!item.sectionLabelKey && (
                <li aria-hidden={isCollapsed} className={styles['section-heading']}>
                  <span>{sidebarT(item.sectionLabelKey)}</span>
                </li>
              )}
              <SidebarItem collapsed={isCollapsed} item={item} onExpandSidebar={handleToggle} onNavigate={onNavigate} />
            </React.Fragment>
          ))}
        </ul>
      </nav>

      {!!(footer || userLabel) && (
        <div className={styles['footer']}>
          {footer}
          {userLabel}
        </div>
      )}
    </aside>
  );
};
