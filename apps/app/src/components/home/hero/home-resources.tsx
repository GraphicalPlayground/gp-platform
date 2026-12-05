// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { AppRoutes } from '@/config/app-routes';
import { Slider } from '@/components/slider/slider';
import styles from './home-resources.module.css';

type ResourceKind = 'article' | 'guide' | 'breakdown' | 'interview';

const RESOURCE_CAROUSEL_LIMIT = 10;

interface ResourceIconProps {
  kind: ResourceKind;
}

const ResourceIcon: React.FC<ResourceIconProps> = ({ kind }) => {
  const icon = {
    article: (
      <>
        <path d='M6 3.5h8l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z' />
        <path d='M14 3.5v4h4M8 12h8M8 16h8' />
      </>
    ),
    guide: (
      <>
        <path d='M5 4.5h14v16H7a2 2 0 0 0-2 2v-18Z' />
        <path d='M5 18.5a2 2 0 0 1 2-2h12M9 9h6M9 12.5h6' />
      </>
    ),
    breakdown: (
      <>
        <path d='M4 5h16M4 12h16M4 19h16M8 3v4M16 10v4M11 17v4' />
      </>
    ),
    interview: (
      <>
        <path d='M4 5.5h16v12H9l-5 3v-15Z' />
        <path d='M8 10h8M8 13.5h5' />
      </>
    )
  }[kind];

  return (
    <svg
      aria-hidden='true'
      fill='none'
      height='38'
      stroke='currentColor'
      strokeLinecap='round'
      strokeLinejoin='round'
      strokeWidth='1.5'
      viewBox='0 0 24 24'
      width='38'
    >
      {icon}
    </svg>
  );
};

interface ResourceCardProps {
  kind: ResourceKind;
  title: string;
  author: string;
  featured?: boolean;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ kind, title, author, featured = false }) => (
  <article className={featured ? styles['featuredCard'] : styles['resourceCard']}>
    <div className={styles['imagePlaceholder']}>
      <ResourceIcon kind={kind} />
    </div>
    <div className={styles['cardCopy']}>
      <h3 className={styles['cardTitle']}>{title}</h3>
      <p className={styles['cardAuthor']}>{author}</p>
    </div>
  </article>
);

interface ResourceCarouselProps {
  kind: ResourceKind;
  title: string;
}

const ResourceCarousel: React.FC<ResourceCarouselProps> = ({ kind, title }) => {
  const t = useTranslations('HomeResources');
  const titleId = `home-resources-${kind}`;
  const items = Array.from({ length: RESOURCE_CAROUSEL_LIMIT }, (_, index) => ({
    id: `${kind}-${index + 1}`,
    content: (
      <ResourceCard
        author={t('placeholderAuthor')}
        kind={kind}
        title={t('placeholderTitle', { type: title, number: index + 1 })}
      />
    )
  }));

  return (
    <section aria-labelledby={titleId} className={styles['resourceSection']}>
      <h2 className={styles['sectionTitle']} id={titleId}>
        {title}
      </h2>
      <Slider items={items} label={t('resourceCarousel', { type: title })} />
    </section>
  );
};

export const HomeResources: React.FC = () => {
  const t = useTranslations('HomeResources');

  return (
    <section aria-label={t('resourceSections')} className={styles['resourcesGrid']}>
      <section className={styles['featuredSection']}>
        <p className={styles['eyebrow']}>{t('featuredGuide')}</p>
        <ResourceCard featured author={t('placeholderAuthor')} kind='guide' title={t('featuredGuideTitle')} />
        <p className={styles['featuredDescription']}>{t('featuredGuideDescription')}</p>
        <Link className={styles['browseLink']} href={AppRoutes.technicalLessons}>
          {t('browseTechnicalLessons')} <span aria-hidden='true'>→</span>
        </Link>
      </section>
      <div className={styles['resourceSections']}>
        <ResourceCarousel kind='article' title={t('articles')} />
        <ResourceCarousel kind='guide' title={t('guides')} />
        <ResourceCarousel kind='breakdown' title={t('breakdowns')} />
        <ResourceCarousel kind='interview' title={t('interviews')} />
      </div>
    </section>
  );
};
