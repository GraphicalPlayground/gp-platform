// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import { SmartLink, Text } from '@gp/ui/components';
import { ChevronRightIcon } from '@/components/icons';
import { formatDuration } from '@/data/catalog';
import type { ModuleData } from '@/data/catalog';
import styles from './catalog-view.module.css';

export interface ModuleRowProps {
  readonly isVisible: boolean;
  readonly moduleData: ModuleData;
  readonly stepIndex: number;
  readonly trackSlug: string;
}

/**
 * @brief Single numbered module step row inside an expanded Track folder.
 */
export const ModuleRow: React.FC<ModuleRowProps> = ({ isVisible, moduleData, stepIndex, trackSlug }) => {
  return (
    <SmartLink
      className={styles.moduleRow}
      href={`/catalog/${trackSlug}/${moduleData.slug}`}
      role='listitem'
      tabIndex={isVisible ? undefined : -1}
    >
      <div className={styles.moduleLeft}>
        <span className={styles.moduleStepBadge}>{String(stepIndex + 1).padStart(2, '0')}</span>
        <div className={styles.moduleMain}>
          <span className={styles.moduleTitle}>{moduleData.title}</span>
          <Text as='p' className={styles.moduleDescription} size='100' variant='muted'>
            {moduleData.description}
          </Text>
        </div>
      </div>

      <span className={styles.moduleRight}>
        <span>
          {moduleData.lessons.length} lessons · {formatDuration(moduleData.estimatedMinutes)}
        </span>
        <ChevronRightIcon className={styles.moduleArrow} size={14} />
      </span>
    </SmartLink>
  );
};
