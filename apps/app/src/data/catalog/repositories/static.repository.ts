// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { CATALOG_TRACKS } from '../tracks';
import type { CatalogRepository, LessonJson, ModuleData, TrackData } from '../types';

/**
 * @brief Local static repository backed by modular track definitions and `.json` lesson files.
 */
export class StaticCatalogRepository implements CatalogRepository {
  async getTracks(): Promise<readonly TrackData[]> {
    return CATALOG_TRACKS;
  }

  async getTrackBySlug(trackSlug: string): Promise<TrackData | undefined> {
    return CATALOG_TRACKS.find((track) => track.slug === trackSlug);
  }

  async getModuleBySlugs(
    trackSlug: string,
    moduleSlug: string
  ): Promise<{ readonly track: TrackData; readonly module: ModuleData } | undefined> {
    const track = await this.getTrackBySlug(trackSlug);

    if (!track) {
      return undefined;
    }

    const foundModule = track.modules.find((mod) => mod.slug === moduleSlug);

    if (!foundModule) {
      return undefined;
    }

    return { track, module: foundModule };
  }

  async getLessonBySlugs(trackSlug: string, moduleSlug: string, lessonSlug: string): Promise<LessonJson | undefined> {
    const resolved = await this.getModuleBySlugs(trackSlug, moduleSlug);

    return resolved?.module.lessons.find((lesson) => lesson.slug === lessonSlug);
  }

  async getAllTags(): Promise<readonly string[]> {
    const tagSet = new Set<string>();

    for (const track of CATALOG_TRACKS) {
      for (const mod of track.modules) {
        for (const tag of mod.tags) {
          tagSet.add(tag);
        }
      }
    }

    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
  }
}
