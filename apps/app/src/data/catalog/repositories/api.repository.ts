// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { z } from 'zod';
import { parseLessonJson, parseModuleData, parseTrackData, parseTracks } from '../schema';
import type { CatalogRepository, LessonJson, ModuleData, TrackData } from '../types';

const TagListSchema = z.array(z.string());

/**
 * @brief Backend HTTP repository fetching and validating curriculum data from the API.
 */
export class ApiCatalogRepository implements CatalogRepository {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
  }

  private async fetchJson(path: string): Promise<unknown | undefined> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 60 }
    });

    if (response.status === 404) {
      return undefined;
    }

    if (!response.ok) {
      throw new Error(`Catalog API request failed (${response.status}): ${path}`);
    }

    return response.json();
  }

  async getTracks(): Promise<readonly TrackData[]> {
    const data = await this.fetchJson('/tracks');

    return data ? parseTracks(data) : [];
  }

  async getTrackBySlug(trackSlug: string): Promise<TrackData | undefined> {
    const data = await this.fetchJson(`/tracks/${encodeURIComponent(trackSlug)}`);

    return data ? parseTrackData(data) : undefined;
  }

  async getModuleBySlugs(
    trackSlug: string,
    moduleSlug: string
  ): Promise<{ readonly track: TrackData; readonly module: ModuleData } | undefined> {
    const [track, modulePayload] = await Promise.all([
      this.getTrackBySlug(trackSlug),
      this.fetchJson(`/tracks/${encodeURIComponent(trackSlug)}/modules/${encodeURIComponent(moduleSlug)}`)
    ]);

    if (!track || !modulePayload) {
      return undefined;
    }

    return { module: parseModuleData(modulePayload), track };
  }

  async getLessonBySlugs(trackSlug: string, moduleSlug: string, lessonSlug: string): Promise<LessonJson | undefined> {
    const data = await this.fetchJson(
      `/tracks/${encodeURIComponent(trackSlug)}/modules/${encodeURIComponent(moduleSlug)}/lessons/${encodeURIComponent(lessonSlug)}`
    );

    return data ? parseLessonJson(data) : undefined;
  }

  async getAllTags(): Promise<readonly string[]> {
    const data = await this.fetchJson('/tags');

    return data ? TagListSchema.parse(data) : [];
  }
}
