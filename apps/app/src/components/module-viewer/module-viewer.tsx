// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import { Box, Breadcrumbs, Heading } from '@gp/ui/components';
import { MarkdownViewer } from '@/components/markdown-viewer';
import type { ModuleData, TrackData } from '@/data/catalog';
import { LessonResources } from './lesson-resources';
import { LessonSidebar } from './lesson-sidebar';
import { LessonTagsBar } from './lesson-tags-bar';
import { useModuleLesson } from './use-module-lesson';
import styles from './module-viewer.module.css';

export interface ModuleViewerProps {
  readonly initialLessonSlug?: string;
  readonly moduleData: ModuleData;
  readonly track: TrackData;
}

/**
 * @brief Module Viewer & Lesson Detail orchestrator built with @gp/ui Primer components.
 */
export const ModuleViewer: React.FC<ModuleViewerProps> = ({ initialLessonSlug, moduleData, track }) => {
  const { activeLesson, isLaunched, launchActiveLesson, selectLesson } = useModuleLesson({
    initialLessonSlug,
    lessons: moduleData.lessons
  });

  if (!activeLesson) {
    return null;
  }

  return (
    <div className={styles.viewerRoot}>
      <header className={styles.headerBlock}>
        <Breadcrumbs>
          <Breadcrumbs.Item href='/catalog'>Catalog</Breadcrumbs.Item>
          <Breadcrumbs.Item href={`/catalog?track=${track.slug}`}>{track.title}</Breadcrumbs.Item>
          <Breadcrumbs.Item selected href={`/catalog/${track.slug}/${moduleData.slug}`}>
            {moduleData.title}
          </Breadcrumbs.Item>
        </Breadcrumbs>

        <Heading as='h1' size='4'>
          {activeLesson.title}
        </Heading>
      </header>

      <div className={styles.detailGrid}>
        <div className={styles.mainColumn}>
          <LessonTagsBar difficulty={activeLesson.difficulty} tags={activeLesson.tags} />

          <article aria-label='Description and resources'>
            <Box
              backgroundColor='default'
              borderColor='muted'
              borderRadius='large'
              borderStyle='solid'
              borderWidth='thin'
              className={styles.contentCard}
            >
              <div className={styles.contentBody}>
                <div key={activeLesson.slug} className={styles.resumeFade}>
                  <MarkdownViewer content={activeLesson.resume} />
                </div>
              </div>

              {activeLesson.resources && activeLesson.resources.length > 0 ? (
                <LessonResources resources={activeLesson.resources} />
              ) : null}
            </Box>
          </article>
        </div>

        <LessonSidebar
          activeLesson={activeLesson}
          isLaunched={isLaunched}
          lessons={moduleData.lessons}
          onLaunch={launchActiveLesson}
          onSelectLesson={selectLesson}
        />
      </div>
    </div>
  );
};
