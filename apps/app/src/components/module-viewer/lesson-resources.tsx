// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import { InlineLink, Text } from '@gp/ui/components';
import type { LessonResource } from '@/data/catalog';
import styles from './module-viewer.module.css';

export interface LessonResourcesProps {
  readonly resources: readonly LessonResource[];
}

/**
 * @brief Renders lesson references and external links inside the lesson detail panel.
 */
export const LessonResources: React.FC<LessonResourcesProps> = ({ resources }) => {
  if (resources.length === 0) {
    return null;
  }

  return (
    <section aria-label='Resources' className={styles.resourcesSection}>
      <Text as='div' className={styles.resourcesHeading} font='monospace' size='100' variant='muted'>
        Resources
      </Text>
      <ul className={styles.resourcesList}>
        {resources.map((resource) => (
          <li key={resource.label} className={styles.resourceItem}>
            <Text as='span' size='100'>
              {resource.label}
            </Text>
            {resource.url ? (
              <InlineLink href={resource.url} rel='noopener noreferrer' target='_blank'>
                Open
              </InlineLink>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
};
