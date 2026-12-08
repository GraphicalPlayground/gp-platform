// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { UserButton, useAuth } from '@clerk/nextjs';
import clsx from 'clsx';
import { InlineLink, NavList, SmartLink } from '@gp/ui/components';
import { AwardIcon, CatalogIcon, DashboardIcon, MenuIcon, SettingsIcon, UserIcon, XIcon } from '@/components/icons';
import type { AppIconProps } from '@/components/icons';
import { APP_NAVIGATION, isNavItemActive } from '@/config/navigation';
import type { NavIconName } from '@/config/navigation';
import styles from './app-shell.module.css';

export interface AppSidebarProps {
  readonly isOpen?: boolean;
  readonly onClose?: () => void;
}

export interface AppShellProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

const NAV_ICON_MAP: Record<NavIconName, React.FC<AppIconProps>> = {
  catalog: CatalogIcon,
  certifications: AwardIcon,
  dashboard: DashboardIcon,
  profile: UserIcon,
  settings: SettingsIcon
};

/**
 * @brief Reusable fixed sidebar navigation driven by `APP_NAVIGATION` and @gp/ui `NavList`.
 */
export const AppSidebar: React.FC<AppSidebarProps> = ({ isOpen = false, onClose }) => {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();

  return (
    <aside aria-label='Sidebar Nav' className={clsx(styles.sidebar, isOpen && styles.sidebarOpen)}>
      <div className={styles.sidebarHeader}>
        <SmartLink className={styles.brandLink} href='/catalog' onClick={onClose}>
          <img alt='Graphical Playground' height={24} src='/images/logo-icon.svg' width={24} />
          <span>Graphical Playground</span>
        </SmartLink>
        <button aria-label='Close navigation sidebar' className={styles.closeButton} type='button' onClick={onClose}>
          <XIcon size={16} />
        </button>
      </div>

      <div className={styles.sidebarBody}>
        <NavList aria-label='Application navigation'>
          {APP_NAVIGATION.map((group) => (
            <NavList.Group key={group.id} title={group.title}>
              {group.items.map((item) => {
                const IconComponent = NAV_ICON_MAP[item.icon];
                const isActive = isNavItemActive(pathname, item);

                return (
                  <NavList.Item
                    key={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    href={item.href}
                    leadingVisual={IconComponent}
                    onClick={onClose}
                  >
                    {item.label}
                  </NavList.Item>
                );
              })}
            </NavList.Group>
          ))}
        </NavList>
      </div>

      <div className={styles.sidebarFooter}>
        {isSignedIn ? (
          <UserButton showName />
        ) : (
          <InlineLink className={styles.signInLink} href='/sign-in'>
            Sign in
          </InlineLink>
        )}
      </div>
    </aside>
  );
};

/**
 * @brief Zero-prop drop-in shell wrapping any page or Next.js layout with the persistent Sidebar Nav.
 */
export const AppShell: React.FC<AppShellProps> = ({ children, className }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeSidebar = () => setMobileOpen(false);

  return (
    <div className={clsx(styles.shell, className)}>
      <header className={styles.mobileBar}>
        <SmartLink className={styles.brandLink} href='/catalog'>
          <img alt='Graphical Playground' height={24} src='/images/logo-icon.svg' width={24} />
          <span>Graphical Playground</span>
        </SmartLink>
        <button
          aria-expanded={mobileOpen}
          aria-label='Toggle navigation sidebar'
          className={styles.mobileToggle}
          type='button'
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <XIcon size={18} /> : <MenuIcon size={18} />}
        </button>
      </header>

      {mobileOpen ? <div aria-hidden='true' className={styles.backdrop} onClick={closeSidebar} /> : null}

      <AppSidebar isOpen={mobileOpen} onClose={closeSidebar} />

      <main className={styles.main}>
        <div className={styles.mainInner}>{children}</div>
      </main>
    </div>
  );
};
