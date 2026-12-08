// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import { Heading, TextInput } from '@gp/ui/components';
import { SearchIcon, XIcon } from '@/components/icons';
import styles from './catalog-view.module.css';

export interface CatalogHeaderProps {
  readonly onClearQuery: () => void;
  readonly onQueryChange: (value: string) => void;
  readonly query: string;
}

/**
 * @brief Catalog page title bar with Primer TextInput search field.
 */
export const CatalogHeader: React.FC<CatalogHeaderProps> = ({ onClearQuery, onQueryChange, query }) => {
  return (
    <header className={styles.headerRow}>
      <Heading as='h1' size='4'>
        Catalog
      </Heading>

      <div className={styles.searchWrap}>
        <TextInput
          fullWidth
          aria-label='Search catalog'
          leadingVisual={<SearchIcon size={16} />}
          placeholder='Search...'
          size='small'
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        {query.length > 0 ? (
          <button aria-label='Clear search' className={styles.searchClearBtn} type='button' onClick={onClearQuery}>
            <XIcon size={14} />
          </button>
        ) : null}
      </div>
    </header>
  );
};
