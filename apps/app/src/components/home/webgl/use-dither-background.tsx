// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import styles from './dither-background.module.css';
import type { UseDitherBackgroundOptions } from './dither-types';
import { WebGLDitherSurface } from './webgl-dither-surface';

export { WebGLDitherSurface };
export type {
  DitherMaskMode,
  DitherPaletteType,
  DitherPatternType,
  UseDitherBackgroundOptions,
  WebGLDitherSurfaceProps
} from './dither-types';

/**
 * Portals an animated WebGL dither backdrop into the element captured by `containerRef`.
 */
export function useDitherBackground({
  className,
  dotOpacity = 0.24,
  enabled = true,
  interactiveCursor = false,
  maskMode = 'bottom',
  palette = 'green',
  transparentBackground = true,
  type = 'ripple'
}: UseDitherBackgroundOptions = {}) {
  const [containerEl, setContainerEl] = useState<HTMLElement | null>(null);
  const containerRef = useCallback((element: HTMLElement | null) => {
    setContainerEl(element);
  }, []);

  useEffect(() => {
    if (!containerEl) return;

    containerEl.classList.add(styles.ditherHost);

    return () => {
      containerEl.classList.remove(styles.ditherHost);
    };
  }, [containerEl]);

  const DitherBackground = useCallback(() => {
    if (!enabled || !containerEl) return null;

    return createPortal(
      <WebGLDitherSurface
        className={clsx(styles.ditherSurface, className)}
        dotOpacity={dotOpacity}
        interactionTarget={containerEl}
        interactiveCursor={interactiveCursor}
        maskMode={maskMode}
        palette={palette}
        transparentBackground={transparentBackground}
        type={type}
      />,
      containerEl
    );
  }, [className, containerEl, dotOpacity, enabled, interactiveCursor, maskMode, palette, transparentBackground, type]);

  return { containerRef, DitherBackground };
}
