// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

export {
  fetchAllCatalogTags,
  fetchAllTracks,
  fetchLessonBySlugs,
  fetchModuleBySlugs,
  fetchTrackBySlug,
  formatDuration,
  getCatalogRepository,
  setCatalogRepository
} from './catalog.repository';

export { ApiCatalogRepository } from './repositories/api.repository';
export { StaticCatalogRepository } from './repositories/static.repository';
export {
  DifficultySchema,
  LessonJsonSchema,
  LessonResourceSchema,
  LessonStatusSchema,
  ModuleDataSchema,
  TrackDataSchema,
  TrackListSchema,
  parseLessonJson,
  parseModuleData,
  parseTrackData,
  parseTracks
} from './schema';

export type {
  CatalogRepository,
  Difficulty,
  LessonJson,
  LessonResource,
  LessonStatus,
  ModuleData,
  TrackData
} from './types';
