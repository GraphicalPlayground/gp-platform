// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import { Box, Button, Select, Text } from '@gp/ui/components';
import type { Difficulty } from '@/data/catalog';
import styles from './catalog-view.module.css';

export interface CatalogFiltersProps {
  readonly availableTags: readonly string[];
  readonly difficultyFilter: 'all' | Difficulty;
  readonly hasActiveFilters: boolean;
  readonly moduleCount: number;
  readonly onDifficultyChange: (value: 'all' | Difficulty) => void;
  readonly onReset: () => void;
  readonly onTagChange: (value: string) => void;
  readonly selectedTag: string;
  readonly trackCount: number;
}

/**
 * @brief Primer Box filter toolbar with level/topic Select controls and result counter.
 */
export const CatalogFilters: React.FC<CatalogFiltersProps> = ({
  availableTags,
  difficultyFilter,
  hasActiveFilters,
  moduleCount,
  onDifficultyChange,
  onReset,
  onTagChange,
  selectedTag,
  trackCount
}) => {
  return (
    <section aria-label='Filter Toolbar'>
      <Box
        backgroundColor='subtle'
        borderColor='muted'
        borderRadius='medium'
        borderStyle='solid'
        borderWidth='thin'
        className={styles.filterToolbar}
      >
        <div className={styles.filterGroup}>
          <Select
            aria-label='Filter by difficulty'
            size='medium'
            value={difficultyFilter}
            onChange={(event) => onDifficultyChange(event.target.value as 'all' | Difficulty)}
          >
            <Select.Option value='all'>All levels</Select.Option>
            <Select.Option value='beginner'>Beginner</Select.Option>
            <Select.Option value='intermediate'>Intermediate</Select.Option>
            <Select.Option value='advanced'>Advanced</Select.Option>
          </Select>

          <Select
            aria-label='Filter by topic'
            size='medium'
            value={selectedTag}
            onChange={(event) => onTagChange(event.target.value)}
          >
            <Select.Option value='all'>All topics</Select.Option>
            {availableTags.map((tag) => (
              <Select.Option key={tag} value={tag}>
                {tag}
              </Select.Option>
            ))}
          </Select>

          {hasActiveFilters ? (
            <Button size='small' variant='subtle' onClick={onReset}>
              Reset
            </Button>
          ) : null}
        </div>

        <Text as='span' font='monospace' size='100' variant='muted'>
          {trackCount} tracks · {moduleCount} modules
        </Text>
      </Box>
    </section>
  );
};
