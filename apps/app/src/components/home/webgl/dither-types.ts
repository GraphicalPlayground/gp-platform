// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

export type DitherPatternType = 'wave' | 'ripple';
export type DitherPaletteType = 'green' | 'iridescent' | 'purple-pink' | 'blue-yellow';
export type DitherMaskMode = 'bottom' | 'bands' | 'top-fade';

export interface WebGLDitherSurfaceProps {
  readonly className?: string;
  readonly dotOpacity?: number;
  readonly interactiveCursor?: boolean;
  readonly interactionTarget?: HTMLElement | null;
  readonly maskMode?: DitherMaskMode;
  readonly palette?: DitherPaletteType;
  /**
   * Composites the dithered surface over transparency so the host background remains visible.
   */
  readonly transparentBackground?: boolean;
  readonly type?: DitherPatternType;
}

export interface UseDitherBackgroundOptions {
  readonly className?: string;
  readonly dotOpacity?: number;
  readonly enabled?: boolean;
  readonly interactiveCursor?: boolean;
  readonly maskMode?: DitherMaskMode;
  readonly palette?: DitherPaletteType;
  readonly transparentBackground?: boolean;
  readonly type?: DitherPatternType;
}

export interface DitherUniformLocations {
  readonly time: WebGLUniformLocation | null;
  readonly devicePixelRatio: WebGLUniformLocation | null;
  readonly resolution: WebGLUniformLocation | null;
  readonly mouse: WebGLUniformLocation | null;
  readonly mouseActive: WebGLUniformLocation | null;
  readonly type: WebGLUniformLocation | null;
  readonly palette: WebGLUniformLocation | null;
  readonly maskMode: WebGLUniformLocation | null;
  readonly transparent: WebGLUniformLocation | null;
  readonly dotOpacity: WebGLUniformLocation | null;
  readonly color0: WebGLUniformLocation | null;
  readonly color1: WebGLUniformLocation | null;
  readonly dotColor: WebGLUniformLocation | null;
  readonly accentPink: WebGLUniformLocation | null;
  readonly accentYellow: WebGLUniformLocation | null;
  readonly accentGreen: WebGLUniformLocation | null;
  readonly dotPink: WebGLUniformLocation | null;
  readonly dotYellow: WebGLUniformLocation | null;
  readonly dotGreen: WebGLUniformLocation | null;
}
