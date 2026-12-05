// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import type { SidebarNavItem } from './sidebar-item.tsx';
import { AppExternalUrls } from '@/config/app-config';
import { AppRoutes } from '@/config/app-routes';

export const appSidebarItems: SidebarNavItem[] = [
  { id: 'dashboard', labelKey: 'dashboard', href: AppRoutes.dashboard, iconName: 'dashboard' },
  { id: 'gp-studios', labelKey: 'gpStudios', href: AppRoutes.gpStudios, iconName: 'engine' },
  {
    id: 'technical-lessons',
    labelKey: 'technicalLessons',
    href: AppRoutes.technicalLessons,
    iconName: 'catalog'
  },
  {
    id: 'certifications',
    labelKey: 'certifications',
    href: AppRoutes.certifications,
    iconName: 'certification',
    children: [
      { labelKey: 'certificationViewer', href: AppRoutes.certifications },
      { labelKey: 'certificationVerifier', href: AppRoutes.certificationVerifier }
    ]
  },
  {
    id: 'profile',
    labelKey: 'profile',
    href: AppRoutes.profile,
    iconName: 'profile',
    children: [
      { labelKey: 'publicProfile', href: AppRoutes.profile },
      { labelKey: 'editProfile', href: AppRoutes.profileEditor }
    ]
  },
  {
    id: 'settings',
    labelKey: 'settings',
    href: AppRoutes.settings,
    iconName: 'settings',
    children: [
      { labelKey: 'general', href: AppRoutes.settings },
      { labelKey: 'appearance', href: AppRoutes.settingsAppearance },
      { labelKey: 'notifications', href: AppRoutes.settingsNotifications }
    ]
  },
  {
    id: 'help-center',
    labelKey: 'helpCenter',
    href: AppExternalUrls.help,
    iconName: 'help',
    external: true,
    sectionLabelKey: 'supportCommunity'
  },
  {
    id: 'community',
    labelKey: 'community',
    href: AppExternalUrls.community,
    iconName: 'community',
    external: true
  },
  {
    id: 'github-organization',
    labelKey: 'githubOrganization',
    href: AppExternalUrls.github,
    iconName: 'github',
    external: true
  },
  {
    id: 'system-status',
    labelKey: 'systemStatus',
    href: AppExternalUrls.status,
    iconName: 'status',
    external: true
  },
  {
    id: 'site-map',
    labelKey: 'siteMap',
    href: AppExternalUrls.siteMap,
    iconName: 'sitemap',
    external: true
  }
];

export const adminSidebarItems: SidebarNavItem[] = [
  { id: 'admin-dashboard', labelKey: 'adminDashboard', href: '/admin', iconName: 'dashboard' },
  {
    id: 'admin-catalog',
    labelKey: 'adminCatalog',
    href: '/admin/catalog',
    iconName: 'catalog',
    children: [
      { labelKey: 'lessonDetail', href: '/admin/catalog/lesson' },
      { labelKey: 'lessonEditor', href: '/admin/editor' }
    ]
  },
  { id: 'admin-player', labelKey: 'adminPlayer', href: '/admin/player', iconName: 'player' },
  {
    id: 'admin-certifications',
    labelKey: 'adminCertifications',
    href: '/admin/certifications',
    iconName: 'certification',
    children: [
      { labelKey: 'certificationViewer', href: '/admin/certifications' },
      { labelKey: 'certificationVerifier', href: '/admin/certifications/verifier' },
      { labelKey: 'certificationCreator', href: '/admin/certifications/creator' }
    ]
  },
  {
    id: 'admin-profile',
    labelKey: 'adminProfile',
    href: '/admin/profile',
    iconName: 'profile',
    children: [
      { labelKey: 'publicProfile', href: '/admin/profile' },
      { labelKey: 'editProfile', href: '/admin/profile/edit' }
    ]
  }
];
