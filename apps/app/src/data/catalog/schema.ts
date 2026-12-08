// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { z } from 'zod';
import type { LessonJson, ModuleData, TrackData } from './types';

export const DifficultySchema = z.enum(['beginner', 'intermediate', 'advanced']);

export const LessonStatusSchema = z.enum(['completed', 'in-progress', 'available']);

export const LessonResourceSchema = z.object({
  label: z.string().min(1),
  type: z.enum(['doc', 'paper', 'repo', 'reference']).optional(),
  url: z.string().min(1).optional()
});

export const LessonJsonSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  order: z.number().int().positive(),
  estimatedMinutes: z.number().int().nonnegative(),
  difficulty: DifficultySchema,
  tags: z.array(z.string()),
  summary: z.string(),
  resume: z.string(),
  resources: z.array(LessonResourceSchema).optional(),
  status: LessonStatusSchema.optional()
});

export const ModuleDataSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  trackSlug: z.string().min(1),
  code: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
  difficulty: DifficultySchema,
  tags: z.array(z.string()),
  estimatedMinutes: z.number().int().nonnegative(),
  lessons: z.array(LessonJsonSchema)
});

export const TrackDataSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  code: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string(),
  description: z.string(),
  difficulty: DifficultySchema,
  tags: z.array(z.string()),
  modules: z.array(ModuleDataSchema)
});

export const TrackListSchema = z.array(TrackDataSchema);

export function parseLessonJson(input: unknown): LessonJson {
  return LessonJsonSchema.parse(input);
}

export function parseModuleData(input: unknown): ModuleData {
  return ModuleDataSchema.parse(input);
}

export function parseTrackData(input: unknown): TrackData {
  return TrackDataSchema.parse(input);
}

export function parseTracks(input: unknown): readonly TrackData[] {
  return TrackListSchema.parse(input);
}
