// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import styles from './navbar.module.css';
import Link from 'next/link';
import { BrandIcon, NavDropdown } from '@gp/ui/components';
import type { NavDropdownType } from '@gp/ui/components';
import { Urls } from '@gp/seo/utils';
import { AppExternalUrls } from '@/config/app-config';
import { AppRoutes } from '@/config/app-routes';
import { useTranslations } from 'next-intl';

const marketingUrl = (path: string) => `${Urls.BaseUrl}${path}`;

/**
 * @brief Props for the Navbar component.
 *
 * `children` is the actions slot on the right (notifications, user menu, ...).
 * The menu button is only visible on small screens and is meant to toggle the Sidebar.
 */
export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  onMenuClick?: () => void;
  menuExpanded?: boolean;
  menuControls?: string;
  menuLabel?: string;
}

/**
 * @brief The Navbar component renders the top bar of the application.
 */
export const Navbar: React.FC<NavbarProps> = ({
  onMenuClick,
  menuExpanded,
  menuControls,
  menuLabel,
  className,
  children,
  ...rest
}) => {
  const t = useTranslations('Navbar');
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const marketingNavigation: NavDropdownType[] = [
    {
      title: t('platform'),
      groups: [
        {
          title: t('products'),
          items: [
            { title: t('gpEngine'), url: marketingUrl('/products/engine'), subtitle: t('graphicsRenderingCore') },
            { title: t('gpCloud'), url: marketingUrl('/products/cloud'), subtitle: t('cloudProjectExecution') },
            { title: t('gpStudio'), url: marketingUrl('/products/studio'), subtitle: t('visualWorkspaceEditor') },
            { title: t('gpHandbook'), url: marketingUrl('/products/handbook'), subtitle: t('productGuides') }
          ]
        },
        {
          title: t('overview'),
          items: [
            { title: t('features'), url: marketingUrl('/features'), subtitle: t('discoverPlatform') },
            { title: t('developerApi'), url: AppExternalUrls.developerApi }
          ]
        }
      ]
    },
    {
      title: t('solutions'),
      groups: [
        {
          title: t('learnAndBuild'),
          items: [
            { title: t('curriculum'), url: marketingUrl('/curriculum'), subtitle: t('learningPaths') },
            {
              title: t('certifications'),
              url: marketingUrl(AppRoutes.certifications),
              subtitle: t('projectCredentials')
            },
            { title: t('showcases'), url: marketingUrl('/showcases'), subtitle: t('communityProjects') },
            { title: t('research'), url: marketingUrl('/research'), subtitle: t('technicalPapers') }
          ]
        }
      ]
    },
    {
      title: t('resources'),
      groups: [
        {
          title: t('learnAndGetHelp'),
          items: [
            { title: t('guides'), url: marketingUrl('/guides'), subtitle: t('stepByStepTutorials') },
            { title: t('technicalArticles'), url: marketingUrl('/tech-articles'), subtitle: t('engineeringInsights') },
            { title: t('glossary'), url: marketingUrl('/glossary'), subtitle: t('graphicsTerminology') },
            { title: t('helpCenter'), url: marketingUrl('/help'), subtitle: t('answersAndSupport') }
          ]
        }
      ]
    },
    {
      title: t('company'),
      groups: [
        {
          title: t('aboutGraphicalPlayground'),
          items: [
            { title: t('aboutUs'), url: marketingUrl('/about'), subtitle: t('missionAndStory') },
            { title: t('contactUs'), url: marketingUrl('/contact'), subtitle: t('getInTouch') },
            { title: t('sponsors'), url: marketingUrl('/sponsors'), subtitle: t('sponsorsSubtitle') },
            { title: t('careers'), url: marketingUrl('/careers'), subtitle: t('joinTheTeam') }
          ]
        }
      ]
    }
  ];

  useEffect(() => {
    if (openMenu === null) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpenMenu(null);
    }

    document.addEventListener('keydown', handleEscape);

    return () => document.removeEventListener('keydown', handleEscape);
  }, [openMenu]);

  return (
    <header className={clsx(styles['navbar'], className)} {...rest}>
      {!!onMenuClick && (
        <button
          aria-controls={menuControls}
          aria-expanded={menuExpanded}
          aria-label={menuLabel ?? t('openNavigation')}
          className={styles['menu-button']}
          type='button'
          onClick={onMenuClick}
        >
          <span aria-hidden className={styles['menu-bar']} />
          <span aria-hidden className={styles['menu-bar']} />
          <span aria-hidden className={styles['menu-bar']} />
        </button>
      )}

      <Link aria-label={t('homeLink')} className={styles['logo']} href='/'>
        <BrandIcon fill='currentColor' height={24} variant='icon' />
      </Link>

      <nav aria-label={t('marketingNavigation')} className={styles['navigation']}>
        <ul className={styles['nav-list']}>
          {marketingNavigation.map((item, index) => (
            <li key={item.title}>
              <NavDropdown
                {...item}
                isOpen={openMenu === index}
                onOpenChange={(nextOpen) => {
                  setOpenMenu((current) => (nextOpen ? index : current === index ? null : current));
                }}
              />
            </li>
          ))}
          <li>
            <a className={styles['pricing-link']} href={marketingUrl('/pricing')}>
              {t('pricing')}
            </a>
          </li>
        </ul>
      </nav>

      <div className={styles['actions']}>
        {children}
        <a className={styles['sign-in']} href={marketingUrl('/sign-in')}>
          {t('signIn')}
        </a>
      </div>
    </header>
  );
};
