// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

export type NavIconName = 'dashboard' | 'catalog' | 'certifications' | 'profile' | 'settings';

export interface NavItemConfig {
  readonly href: string;
  readonly icon: NavIconName;
  readonly label: string;
  readonly match: 'exact' | 'prefix';
}

export interface NavGroupConfig {
  readonly id: string;
  readonly items: readonly NavItemConfig[];
  readonly title: string;
}

export const APP_NAVIGATION: readonly NavGroupConfig[] = [
  {
    id: 'workspace',
    title: 'Workspace',
    items: [
      { href: '/dashboard', icon: 'dashboard', label: 'Dashboard', match: 'prefix' },
      { href: '/catalog', icon: 'catalog', label: 'Catalog', match: 'prefix' },
      { href: '/certifications', icon: 'certifications', label: 'Certifications', match: 'prefix' }
    ]
  },
  {
    id: 'account',
    title: 'Account',
    items: [
      { href: '/profile', icon: 'profile', label: 'Public Profile', match: 'exact' },
      { href: '/profile/edit', icon: 'settings', label: 'Edit Profile', match: 'prefix' }
    ]
  }
];

export function isNavItemActive(pathname: string, item: NavItemConfig): boolean {
  if (item.match === 'exact') {
    return pathname === item.href;
  }

  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}
