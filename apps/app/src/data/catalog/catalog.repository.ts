// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { ApiCatalogRepository } from './repositories/api.repository';
import { StaticCatalogRepository } from './repositories/static.repository';
import type { CatalogRepository, LessonJson, ModuleData, TrackData } from './types';

function createDefaultRepository(): CatalogRepository {
  const apiUrl = process.env['CATALOG_API_URL']?.trim();

  if (apiUrl) {
    return new ApiCatalogRepository(apiUrl);
  }

  return new StaticCatalogRepository();
}

let activeRepository: CatalogRepository = createDefaultRepository();

export function setCatalogRepository(repository: CatalogRepository): void {
  activeRepository = repository;
}

export function getCatalogRepository(): CatalogRepository {
  return activeRepository;
}

export function fetchAllTracks(): Promise<readonly TrackData[]> {
  return activeRepository.getTracks();
}

export function fetchTrackBySlug(trackSlug: string): Promise<TrackData | undefined> {
  return activeRepository.getTrackBySlug(trackSlug);
}

export function fetchModuleBySlugs(
  trackSlug: string,
  moduleSlug: string
): Promise<{ readonly track: TrackData; readonly module: ModuleData } | undefined> {
  return activeRepository.getModuleBySlugs(trackSlug, moduleSlug);
}

export function fetchLessonBySlugs(
  trackSlug: string,
  moduleSlug: string,
  lessonSlug: string
): Promise<LessonJson | undefined> {
  return activeRepository.getLessonBySlugs(trackSlug, moduleSlug, lessonSlug);
}

export function fetchAllCatalogTags(): Promise<readonly string[]> {
  return activeRepository.getAllTags();
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;

  return remainder === 0 ? `${hours}h` : `${hours}h ${remainder}m`;
}
