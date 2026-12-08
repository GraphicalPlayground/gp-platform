// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import { Box, Heading, SmartLink, Timeline } from '@gp/ui/components';
import { formatDuration } from '@/data/catalog';
import type { TrackData } from '@/data/catalog';
import styles from './catalog-view.module.css';

export interface CatalogRoadmapProps {
  readonly onSelectTrack: (trackSlug: string) => void;
  readonly tracks: readonly TrackData[];
}

/**
 * @brief Minimal Roadmap panel built with @gp/ui Box and Timeline.
 */
export const CatalogRoadmap: React.FC<CatalogRoadmapProps> = ({ onSelectTrack, tracks }) => {
  return (
    <aside aria-label='Learning roadmap' className={styles.roadmapCard} id='roadmap'>
      <Box
        backgroundColor='default'
        borderColor='muted'
        borderRadius='large'
        borderStyle='solid'
        borderWidth='thin'
        className={styles.roadmapBox}
      >
        <div className={styles.roadmapHeader}>
          <Heading as='h2' size='subhead-large'>
            Roadmap
          </Heading>
        </div>

        <div className={styles.roadmapBody}>
          <Timeline fullWidth>
            {tracks.map((track) => (
              <Timeline.Item key={track.id}>
                <button className={styles.roadmapTrackBtn} type='button' onClick={() => onSelectTrack(track.slug)}>
                  {track.title}
                </button>
                <span className={styles.roadmapModules}>
                  {track.modules.map((mod) => (
                    <SmartLink
                      key={mod.id}
                      className={styles.roadmapModuleLink}
                      href={`/catalog/${track.slug}/${mod.slug}`}
                    >
                      <span>{mod.title}</span>
                      <span className={styles.roadmapModuleTime}>{formatDuration(mod.estimatedMinutes)}</span>
                    </SmartLink>
                  ))}
                </span>
              </Timeline.Item>
            ))}
          </Timeline>
        </div>
      </Box>
    </aside>
  );
};
