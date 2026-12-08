// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SeoMetadata } from '@gp/seo/metadata';
import { Urls } from '@gp/seo/utils';
import { ModuleViewer } from '@/components/module-viewer';
import { fetchModuleBySlugs } from '@/data/catalog';

interface ModuleRouteParams {
  readonly moduleSlug: string;
  readonly trackSlug: string;
}

interface ModuleRouteSearchParams {
  readonly lesson?: string;
}

export async function generateMetadata({ params }: { readonly params: Promise<ModuleRouteParams> }): Promise<Metadata> {
  const { moduleSlug, trackSlug } = await params;
  const resolved = await fetchModuleBySlugs(trackSlug, moduleSlug);

  if (!resolved) {
    return SeoMetadata.for('app', { baseUrl: Urls.SubDomain('app') }).page({
      description: 'Requested curriculum module was not found.',
      path: `/catalog/${trackSlug}/${moduleSlug}`,
      title: 'Module Not Found'
    });
  }

  return SeoMetadata.for('app', { baseUrl: Urls.SubDomain('app') }).page({
    description: resolved.module.description,
    path: `/catalog/${resolved.track.slug}/${resolved.module.slug}`,
    title: `${resolved.module.title} - ${resolved.track.title}`
  });
}

/**
 * @brief Module Viewer & Lesson Detail page displaying all lessons in a module and each lesson's Markdown résumé.
 */
export default async function ModuleDetailPage({
  params,
  searchParams
}: {
  readonly params: Promise<ModuleRouteParams>;
  readonly searchParams: Promise<ModuleRouteSearchParams>;
}) {
  const { moduleSlug, trackSlug } = await params;
  const resolved = await fetchModuleBySlugs(trackSlug, moduleSlug);

  if (!resolved) {
    notFound();
  }

  const query = await searchParams;

  return <ModuleViewer initialLessonSlug={query.lesson} moduleData={resolved.module} track={resolved.track} />;
}
