// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Difficulty, ModuleData, TrackData } from '@/data/catalog';

export interface FilteredTrackEntry {
  readonly matchingModules: readonly ModuleData[];
  readonly track: TrackData;
}

export interface UseCatalogFiltersOptions {
  readonly initialQuery?: string;
  readonly initialTrackSlug?: string;
  readonly tracks: readonly TrackData[];
}

export interface UseCatalogFiltersResult {
  readonly difficultyFilter: 'all' | Difficulty;
  readonly filteredTracks: readonly FilteredTrackEntry[];
  readonly focusTrack: (trackSlug: string) => void;
  readonly hasActiveFilters: boolean;
  readonly isTrackOpen: (trackSlug: string) => boolean;
  readonly query: string;
  readonly resetFilters: () => void;
  readonly selectedTag: string;
  readonly setDifficultyFilter: (value: 'all' | Difficulty) => void;
  readonly setQuery: (value: string) => void;
  readonly setSelectedTag: (value: string) => void;
  readonly toggleTrack: (trackSlug: string) => void;
  readonly totalVisibleModules: number;
}

/**
 * @brief Encapsulates Catalog search, difficulty/topic filtering, and Track folder expansion state.
 */
export function useCatalogFilters({
  initialQuery = '',
  initialTrackSlug,
  tracks
}: UseCatalogFiltersOptions): UseCatalogFiltersResult {
  const defaultOpenSlug =
    initialTrackSlug && tracks.some((track) => track.slug === initialTrackSlug) ? initialTrackSlug : tracks[0]?.slug;

  const [query, setQuery] = useState(initialQuery);
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [openTracks, setOpenTracks] = useState<Record<string, boolean>>(() =>
    defaultOpenSlug ? { [defaultOpenSlug]: true } : {}
  );
  const [syncedTrackSlug, setSyncedTrackSlug] = useState<string | undefined>(initialTrackSlug);

  if (initialTrackSlug !== syncedTrackSlug) {
    setSyncedTrackSlug(initialTrackSlug);

    if (initialTrackSlug && tracks.some((track) => track.slug === initialTrackSlug)) {
      setOpenTracks((prev) => ({ ...prev, [initialTrackSlug]: true }));
    }
  }

  useEffect(() => {
    if (!initialTrackSlug || !tracks.some((track) => track.slug === initialTrackSlug)) {
      return;
    }

    const element = document.getElementById(`track-${initialTrackSlug}`);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [initialTrackSlug, tracks]);

  const normalizedQuery = query.trim().toLowerCase();
  const hasActiveFilters = normalizedQuery.length > 0 || difficultyFilter !== 'all' || selectedTag !== 'all';

  const filteredTracks = useMemo<readonly FilteredTrackEntry[]>(() => {
    return tracks
      .map((track) => {
        const matchingModules = track.modules.filter((mod) => {
          if (difficultyFilter !== 'all' && mod.difficulty !== difficultyFilter) {
            return false;
          }

          if (selectedTag !== 'all' && !mod.tags.includes(selectedTag)) {
            return false;
          }

          if (!normalizedQuery) {
            return true;
          }

          const haystack = [
            track.title,
            mod.title,
            mod.description,
            ...mod.tags,
            ...mod.lessons.map((lesson) => lesson.title)
          ]
            .join(' ')
            .toLowerCase();

          return haystack.includes(normalizedQuery);
        });

        return { matchingModules, track };
      })
      .filter((entry) => entry.matchingModules.length > 0);
  }, [difficultyFilter, normalizedQuery, selectedTag, tracks]);

  const totalVisibleModules = filteredTracks.reduce((sum, entry) => sum + entry.matchingModules.length, 0);

  const isTrackOpen = (trackSlug: string) => (hasActiveFilters ? true : Boolean(openTracks[trackSlug]));

  const toggleTrack = (trackSlug: string) => {
    setOpenTracks((prev) => ({
      ...prev,
      [trackSlug]: !prev[trackSlug]
    }));
  };

  const resetFilters = () => {
    setQuery('');
    setDifficultyFilter('all');
    setSelectedTag('all');
  };

  const focusTrack = (trackSlug: string) => {
    setOpenTracks((prev) => ({ ...prev, [trackSlug]: true }));
    const element = document.getElementById(`track-${trackSlug}`);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return {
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
  };
}
