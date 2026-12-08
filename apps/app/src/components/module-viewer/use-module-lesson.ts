// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import { useEffect, useState } from 'react';
import type { LessonJson } from '@/data/catalog';

export interface UseModuleLessonOptions {
  readonly initialLessonSlug?: string;
  readonly lessons: readonly LessonJson[];
}

export interface UseModuleLessonResult {
  readonly activeIndex: number;
  readonly activeLesson: LessonJson | undefined;
  readonly isLaunched: boolean;
  readonly launchActiveLesson: () => void;
  readonly selectLesson: (slug: string) => void;
}

/**
 * @brief Manages active lesson selection, launch notice state, and `?lesson=<slug>` URL synchronization.
 */
export function useModuleLesson({ initialLessonSlug, lessons }: UseModuleLessonOptions): UseModuleLessonResult {
  const initialIndex = Math.max(
    0,
    lessons.findIndex((lesson) => lesson.slug === initialLessonSlug)
  );

  const [selectedSlug, setSelectedSlug] = useState<string>(lessons[initialIndex]?.slug ?? '');
  const [launchedLessonSlug, setLaunchedLessonSlug] = useState<string | null>(null);

  const activeIndex = Math.max(
    0,
    lessons.findIndex((lesson) => lesson.slug === selectedSlug)
  );
  const activeLesson = lessons[activeIndex] ?? lessons[0];

  useEffect(() => {
    if (!activeLesson || typeof window === 'undefined') {
      return;
    }

    const url = new URL(window.location.href);

    url.searchParams.set('lesson', activeLesson.slug);
    window.history.replaceState(null, '', url.toString());
  }, [activeLesson]);

  const selectLesson = (slug: string) => {
    setSelectedSlug(slug);
    setLaunchedLessonSlug(null);
  };

  const launchActiveLesson = () => {
    if (activeLesson) {
      setLaunchedLessonSlug(activeLesson.slug);
    }
  };

  return {
    activeIndex,
    activeLesson,
    isLaunched: Boolean(activeLesson && launchedLessonSlug === activeLesson.slug),
    launchActiveLesson,
    selectLesson
  };
}
