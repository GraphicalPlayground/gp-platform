// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import clsx from 'clsx';
import { Box, Button, Heading, Text } from '@gp/ui/components';
import { ClockIcon, PlayIcon } from '@/components/icons';
import { formatDuration } from '@/data/catalog';
import type { LessonJson } from '@/data/catalog';
import styles from './module-viewer.module.css';

export interface LessonSidebarProps {
  readonly activeLesson: LessonJson;
  readonly isLaunched: boolean;
  readonly lessons: readonly LessonJson[];
  readonly onLaunch: () => void;
  readonly onSelectLesson: (slug: string) => void;
}

/**
 * @brief Right-hand sidebar for Module Viewer: Start CTA, Time estimation, and clickable Lesson list.
 */
export const LessonSidebar: React.FC<LessonSidebarProps> = ({
  activeLesson,
  isLaunched,
  lessons,
  onLaunch,
  onSelectLesson
}) => {
  return (
    <aside aria-label='Lesson actions and module list' className={styles.sideColumn}>
      <section aria-label='Start lesson'>
        <Box
          backgroundColor='default'
          borderColor='muted'
          borderRadius='large'
          borderStyle='solid'
          borderWidth='thin'
          className={styles.sideCard}
        >
          <Button block leadingVisual={<PlayIcon size={16} />} size='large' variant='primary' onClick={onLaunch}>
            Start lesson
          </Button>

          {isLaunched ? (
            <Text as='p' size='100' variant='muted'>
              Lesson runner placeholder - coming soon.
            </Text>
          ) : null}
        </Box>
      </section>

      <section aria-label='Time estimation'>
        <Box
          backgroundColor='default'
          borderColor='muted'
          borderRadius='large'
          borderStyle='solid'
          borderWidth='thin'
          className={styles.sideCard}
        >
          <div className={styles.timeRow}>
            <span className={styles.timeLabel}>
              <span className={styles.timeIconBadge}>
                <ClockIcon size={14} />
              </span>
              Time estimation
            </span>
            <span className={styles.timeValue}>{formatDuration(activeLesson.estimatedMinutes)}</span>
          </div>
        </Box>
      </section>

      <section aria-label='Lessons in this module'>
        <Box
          backgroundColor='default'
          borderColor='muted'
          borderRadius='large'
          borderStyle='solid'
          borderWidth='thin'
          className={styles.lessonsBox}
        >
          <div className={styles.lessonsHeader}>
            <Heading as='h2' size='subhead-medium'>
              Lessons
            </Heading>
          </div>

          <ul className={styles.lessonsList}>
            {lessons.map((lesson, idx) => {
              const isActive = lesson.slug === activeLesson.slug;

              return (
                <li key={lesson.id} className={styles.lessonItem}>
                  <button
                    aria-current={isActive ? 'true' : undefined}
                    className={clsx(styles.lessonButton, isActive && styles.lessonButtonActive)}
                    type='button'
                    onClick={() => onSelectLesson(lesson.slug)}
                  >
                    <span className={styles.lessonLeft}>
                      <span className={styles.lessonNumber}>{idx + 1}</span>
                      <span className={styles.lessonItemTitle}>{lesson.title}</span>
                    </span>
                    <span className={styles.lessonDuration}>{lesson.estimatedMinutes}m</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Box>
      </section>
    </aside>
  );
};
