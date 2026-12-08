// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import { Box, Token } from '@gp/ui/components';
import type { Difficulty } from '@/data/catalog';
import styles from './module-viewer.module.css';

export interface LessonTagsBarProps {
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
}

/**
 * @brief Primer Box and Token bar displaying lesson difficulty and topic tags.
 */
export const LessonTagsBar: React.FC<LessonTagsBarProps> = ({ difficulty, tags }) => {
  return (
    <section aria-label='Lesson tags'>
      <Box
        backgroundColor='subtle'
        borderColor='muted'
        borderRadius='large'
        borderStyle='solid'
        borderWidth='thin'
        className={styles.tagsBar}
      >
        <Token variant='outline'>{difficulty}</Token>
        {tags.map((tag) => (
          <Token key={tag} variant='outline'>
            {tag}
          </Token>
        ))}
      </Box>
    </section>
  );
};
