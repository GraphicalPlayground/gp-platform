// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import { Box, Button, Text } from '@gp/ui/components';
import type { TrackData } from '@/data/catalog';
import { CatalogFilters } from './catalog-filters';
import { CatalogHeader } from './catalog-header';
import { CatalogRoadmap } from './catalog-roadmap';
import { TrackFolder } from './track-folder';
import { useCatalogFilters } from './use-catalog-filters';
import styles from './catalog-view.module.css';

export interface CatalogViewProps {
  readonly availableTags: readonly string[];
  readonly initialQuery?: string;
  readonly initialTrackSlug?: string;
  readonly tracks: readonly TrackData[];
}

/**
 * @brief Catalog page orchestrating header search, Primer filters, Track folders, and Roadmap.
 */
export const CatalogView: React.FC<CatalogViewProps> = ({
  availableTags,
  initialQuery = '',
  initialTrackSlug,
  tracks
}) => {
  const {
    difficultyFilter,
    filteredTracks,
    focusTrack,
    hasActiveFilters,
    isTrackOpen,
    query,
    resetFilters,
    selectedTag,
    setDifficultyFilter,
    setQuery,
    setSelectedTag,
    toggleTrack,
    totalVisibleModules
  } = useCatalogFilters({ initialQuery, initialTrackSlug, tracks });

  return (
    <div className={styles.catalogRoot}>
      <CatalogHeader query={query} onClearQuery={() => setQuery('')} onQueryChange={setQuery} />

      <CatalogFilters
        availableTags={availableTags}
        difficultyFilter={difficultyFilter}
        hasActiveFilters={hasActiveFilters}
        moduleCount={totalVisibleModules}
        selectedTag={selectedTag}
        trackCount={filteredTracks.length}
        onDifficultyChange={setDifficultyFilter}
        onReset={resetFilters}
        onTagChange={setSelectedTag}
      />

      <div className={styles.mainGrid}>
        <div className={styles.tracksColumn}>
          {filteredTracks.length > 0 ? (
            filteredTracks.map(({ matchingModules, track }) => (
              <TrackFolder
                key={track.id}
                isEntryTrack={track.slug === tracks[0]?.slug}
                isOpen={isTrackOpen(track.slug)}
                modules={matchingModules}
                track={track}
                onToggle={() => toggleTrack(track.slug)}
              />
            ))
          ) : (
            <Box
              backgroundColor='subtle'
              borderColor='muted'
              borderRadius='large'
              borderStyle='solid'
              borderWidth='thin'
              className={styles.emptyCard}
              padding='normal'
            >
              <Text as='p' size='200' variant='muted'>
                No matching tracks or modules.
              </Text>
              <Button size='small' variant='secondary' onClick={resetFilters}>
                Reset filters
              </Button>
            </Box>
          )}
        </div>

        <CatalogRoadmap tracks={tracks} onSelectTrack={focusTrack} />
      </div>
    </div>
  );
};
