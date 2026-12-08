// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type LessonStatus = 'completed' | 'in-progress' | 'available';

export interface LessonResource {
  readonly label: string;
  readonly type?: 'doc' | 'paper' | 'repo' | 'reference';
  readonly url?: string;
}

export interface LessonJson {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly order: number;
  readonly estimatedMinutes: number;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly summary: string;
  readonly resume: string;
  readonly resources?: readonly LessonResource[];
  readonly status?: LessonStatus;
}

export interface ModuleData {
  readonly id: string;
  readonly slug: string;
  readonly trackSlug: string;
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly estimatedMinutes: number;
  readonly lessons: readonly LessonJson[];
}

export interface TrackData {
  readonly id: string;
  readonly slug: string;
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly modules: readonly ModuleData[];
}

/**
 * @brief Swappable data-access contract for curriculum tracks, modules, and lessons.
 * @details Implement this interface against the backend API when ready without changing UI components.
 */
export interface CatalogRepository {
  getTracks(): Promise<readonly TrackData[]>;
  getTrackBySlug(trackSlug: string): Promise<TrackData | undefined>;
  getModuleBySlugs(
    trackSlug: string,
    moduleSlug: string
  ): Promise<{ readonly track: TrackData; readonly module: ModuleData } | undefined>;
  getLessonBySlugs(trackSlug: string, moduleSlug: string, lessonSlug: string): Promise<LessonJson | undefined>;
  getAllTags(): Promise<readonly string[]>;
}
