// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import type { TrackData } from '../types';
import { ADVANCED_GPU_TRACK } from './advanced-gpu.track';
import { ENGINE_ARCHITECTURE_TRACK } from './engine-architecture.track';
import { GRAPHICS_MATH_TRACK } from './graphics-math.track';
import { RENDERING_PIPELINE_TRACK } from './rendering-pipeline.track';

export const CATALOG_TRACKS: readonly TrackData[] = [
  GRAPHICS_MATH_TRACK,
  RENDERING_PIPELINE_TRACK,
  ENGINE_ARCHITECTURE_TRACK,
  ADVANCED_GPU_TRACK
];
