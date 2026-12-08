// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React from 'react';
import clsx from 'clsx';
import { Heading, Label, Text } from '@gp/ui/components';
import { ChevronRightIcon, FolderIcon, FolderOpenIcon } from '@/components/icons';
import type { ModuleData, TrackData } from '@/data/catalog';
import { ModuleRow } from './module-row';
import styles from './catalog-view.module.css';

export interface TrackFolderProps {
  readonly isEntryTrack?: boolean;
  readonly isOpen: boolean;
  readonly modules: readonly ModuleData[];
  readonly onToggle: () => void;
  readonly track: TrackData;
}

/**
 * @brief Spacious Track folder card with smooth dropdown animation and numbered module steps.
 */
export const TrackFolder: React.FC<TrackFolderProps> = ({ isEntryTrack = false, isOpen, modules, onToggle, track }) => {
  const contentId = `track-folder-${track.slug}`;
  const totalLessons = modules.reduce((sum, mod) => sum + mod.lessons.length, 0);

  return (
    <section
      aria-labelledby={`track-title-${track.slug}`}
      className={clsx(styles.folderCard, isOpen && styles.folderCardOpen)}
      id={`track-${track.slug}`}
    >
      <button
        aria-controls={contentId}
        aria-expanded={isOpen}
        className={styles.folderHeaderBtn}
        type='button'
        onClick={onToggle}
      >
        <div className={styles.folderIdentity}>
          <span className={styles.folderIconBadge}>
            {isOpen ? <FolderOpenIcon size={20} /> : <FolderIcon size={20} />}
          </span>

          <div className={styles.folderTitleGroup}>
            <div className={styles.trackTitleRow}>
              <Heading as='h2' className={styles.trackTitle} id={`track-title-${track.slug}`} size='6'>
                {track.title}
              </Heading>
              {isEntryTrack ? (
                <Label color='green' size='small'>
                  Start here
                </Label>
              ) : null}
            </div>
            <Text as='p' size='100' variant='muted'>
              {track.subtitle}
            </Text>
          </div>
        </div>

        <span className={styles.folderRightMeta}>
          <span className={styles.folderStatsPill}>
            {modules.length} {modules.length === 1 ? 'module' : 'modules'} · {totalLessons} lessons
          </span>
          <span aria-hidden='true' className={styles.chevronBadge}>
            <ChevronRightIcon className={clsx(styles.chevronIcon, isOpen && styles.chevronIconOpen)} size={16} />
          </span>
        </span>
      </button>

      <div
        aria-hidden={!isOpen}
        className={clsx(styles.folderCollapse, isOpen && styles.folderCollapseOpen)}
        id={contentId}
      >
        <div className={styles.folderCollapseInner}>
          <div className={styles.folderBody}>
            <div className={styles.modulesList} role='list'>
              {modules.map((mod, idx) => (
                <ModuleRow key={mod.id} isVisible={isOpen} moduleData={mod} stepIndex={idx} trackSlug={track.slug} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
