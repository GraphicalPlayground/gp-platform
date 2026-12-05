// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import clsx from 'clsx';
import styles from './sidebar-item.module.css';
import type { Route } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

/**
 * @brief A sub-entry displayed under a sidebar item.
 */
export interface SidebarNavChild {
  labelKey: string;
  href: string;
}

export type SidebarIconName =
  | 'dashboard'
  | 'engine'
  | 'catalog'
  | 'certification'
  | 'profile'
  | 'player'
  | 'editor'
  | 'settings'
  | 'help'
  | 'community'
  | 'github'
  | 'status'
  | 'sitemap';

/**
 * @brief A sidebar entry. When `children` is set, the entry toggles a submenu instead of navigating.
 */
export interface SidebarNavItem {
  id: string;
  labelKey: string;
  href: string;
  icon?: React.ReactNode;
  iconName?: SidebarIconName;
  children?: SidebarNavChild[];
  external?: boolean;
  sectionLabelKey?: string;
}

/**
 * @brief Props for the SidebarItem component.
 */
export interface SidebarItemProps extends React.HTMLAttributes<HTMLLIElement> {
  item: SidebarNavItem;
  collapsed: boolean;
  onExpandSidebar?: () => void;
  onNavigate?: () => void;
}

const isActive = (pathname: string, href: string): boolean =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

const SidebarIcon: React.FC<{ name: SidebarIconName }> = ({ name }) => {
  const iconShape = {
    dashboard: (
      <>
        <rect height='7' rx='1' width='7' x='3' y='3' />
        <rect height='5' rx='1' width='7' x='14' y='3' />
        <rect height='7' rx='1' width='5' x='3' y='14' />
        <rect height='9' rx='1' width='9' x='12' y='12' />
      </>
    ),
    engine: (
      <>
        <rect height='10' rx='2' width='10' x='7' y='7' />
        <path d='M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4' />
        <circle cx='12' cy='12' r='1.5' />
      </>
    ),
    catalog: (
      <>
        <path d='M5 3.5h14v17H7a2 2 0 0 0-2 2v-19Z' />
        <path d='M5 18.5a2 2 0 0 1 2-2h12M9 8h6M9 12h6' />
      </>
    ),
    certification: (
      <>
        <circle cx='12' cy='9' r='5.5' />
        <path d='m9 14-1 7 4-2 4 2-1-7M12 6.5l.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.2 1.8-.3L12 6.5Z' />
      </>
    ),
    profile: (
      <>
        <circle cx='12' cy='8' r='3.5' />
        <path d='M5 21c0-4 2.8-6 7-6s7 2 7 6' />
      </>
    ),
    player: (
      <>
        <circle cx='12' cy='12' r='9' />
        <path d='m10 8 6 4-6 4V8Z' />
      </>
    ),
    editor: (
      <>
        <path d='M5 3h10l4 4v14H5zM15 3v5h4M8 13l-2 2 2 2M16 13l2 2-2 2M13 12l-2 6' />
      </>
    ),
    settings: (
      <>
        <path d='M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4' />
        <circle cx='12' cy='12' r='6' />
        <circle cx='12' cy='12' r='2' />
      </>
    ),
    help: (
      <>
        <circle cx='12' cy='12' r='9' />
        <path d='M9.6 9a2.5 2.5 0 1 1 4.4 1.6c-1.1 1-2 1.4-2 3M12 17.5v.1' />
      </>
    ),
    community: (
      <>
        <path d='M16 21v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V21M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM17 4.2a3.5 3.5 0 0 1 0 6.8M21 21v-1.5a4 4 0 0 0-3-3.9' />
      </>
    ),
    github: (
      <>
        <path d='M9 19c-4.3 1.4-4.3-2.2-6-2.8M15 21v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.5 6a4.3 4.3 0 0 0-.1-3.2S17.4 2.5 15 4a12 12 0 0 0-6 0C6.6 2.5 5.6 2.8 5.6 2.8A4.3 4.3 0 0 0 5.5 6a4.7 4.7 0 0 0-1.2 3.3c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 9 17.6V21' />
      </>
    ),
    status: (
      <>
        <path d='M3 12h4l3-8 4 16 3-8h4' />
      </>
    ),
    sitemap: (
      <>
        <path d='M9 6h12M9 12h12M9 18h12M3 6h.01M3 12h.01M3 18h.01' />
      </>
    )
  }[name];

  return (
    <svg
      aria-hidden='true'
      fill='none'
      height='20'
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth='1.7'
      viewBox='0 0 24 24'
      width='20'
    >
      {iconShape}
    </svg>
  );
};

/**
 * @brief Renders one sidebar entry, with an optional expandable submenu.
 */
export const SidebarItem: React.FC<SidebarItemProps> = ({
  item,
  collapsed,
  onExpandSidebar,
  onNavigate,
  className,
  ...rest
}) => {
  const t = useTranslations('Sidebar');
  const pathname = usePathname();
  const active = isActive(pathname, item.href);
  const hasChildren = Boolean(item.children && item.children.length > 0);
  const [expanded, setExpanded] = React.useState<boolean>(active && !collapsed);
  const [previousState, setPreviousState] = React.useState({ active, collapsed });
  const submenuOpen = expanded && !collapsed;
  const submenuId = `${item.id}-submenu`;

  if (previousState.active !== active || previousState.collapsed !== collapsed) {
    setPreviousState({ active, collapsed });

    if (collapsed) {
      setExpanded(false);
    } else if (active) {
      setExpanded(true);
    }
  }

  const content = (
    <>
      <span aria-hidden className={styles['icon']}>
        {item.icon ?? <SidebarIcon name={item.iconName ?? 'dashboard'} />}
      </span>
      <span className={styles['label']}>{t(item.labelKey)}</span>
      {!!hasChildren && (
        <span aria-hidden className={styles['chevron']}>
          {'\u203a'}
        </span>
      )}
    </>
  );

  return (
    <li
      className={clsx(styles['item'], collapsed && styles['collapsed'], expanded && styles['expanded'], className)}
      {...rest}
    >
      {hasChildren ? (
        <button
          aria-controls={submenuId}
          aria-expanded={!!expanded && !collapsed}
          aria-label={collapsed ? t(item.labelKey) : undefined}
          className={clsx(styles['row'], active && styles['active'])}
          title={collapsed ? t(item.labelKey) : undefined}
          type='button'
          onClick={() => {
            if (collapsed) {
              setExpanded(true);

              onExpandSidebar?.();

              return;
            }

            setExpanded((value) => !value);
          }}
        >
          {content}
        </button>
      ) : item.external ? (
        <a
          aria-label={collapsed ? t(item.labelKey) : undefined}
          className={styles['row']}
          href={item.href}
          rel='noopener noreferrer'
          target='_blank'
          title={collapsed ? t(item.labelKey) : undefined}
          onClick={onNavigate}
        >
          {content}
        </a>
      ) : (
        <Link
          aria-current={active ? 'page' : undefined}
          aria-label={collapsed ? t(item.labelKey) : undefined}
          className={clsx(styles['row'], active && styles['active'])}
          href={item.href as Route}
          title={collapsed ? t(item.labelKey) : undefined}
          onClick={onNavigate}
        >
          {content}
        </Link>
      )}

      {!!hasChildren && (
        <ul
          aria-hidden={!submenuOpen}
          className={clsx(styles['submenu'], submenuOpen && styles['submenuOpen'])}
          id={submenuId}
          inert={!submenuOpen}
        >
          {item.children?.map((child) => (
            <li key={`${child.href}-${child.labelKey}`}>
              <Link
                aria-current={pathname === child.href ? 'page' : undefined}
                className={styles['sublink']}
                href={child.href as Route}
                onClick={onNavigate}
              >
                {t(child.labelKey)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};
