// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import React from 'react';
import type { Metadata } from 'next';
import { SeoMetadata } from '@gp/seo/metadata';
import { Urls } from '@gp/seo/utils';
import { CatalogView } from '@/components/catalog';
import { fetchAllCatalogTags, fetchAllTracks } from '@/data/catalog';

export const metadata: Metadata = SeoMetadata.for('app', { baseUrl: Urls.SubDomain('app') }).page({
  description: 'Browse Graphical Playground curriculum tracks, expand track folders into modules, and preview lessons.',
  path: '/catalog',
  title: 'Catalog'
});

interface CatalogPageSearchParams {
  readonly q?: string;
  readonly track?: string;
}

/**
 * @brief Catalog page displaying curriculum tracks as expandable folders alongside a learning roadmap.
 */
export default async function CatalogPage({
  searchParams
}: {
  readonly searchParams: Promise<CatalogPageSearchParams>;
}) {
  const [params, tracks, availableTags] = await Promise.all([searchParams, fetchAllTracks(), fetchAllCatalogTags()]);

  return (
    <CatalogView
      availableTags={availableTags}
      initialQuery={params.q ?? ''}
      initialTrackSlug={params.track}
      tracks={tracks}
    />
  );
}
