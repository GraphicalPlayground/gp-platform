// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { useReducedMotion } from '@gp/ui/hooks';
import styles from './dither-background.module.css';
import type { WebGLDitherSurfaceProps } from './dither-types';
import { getDitherUniformLocations, isDarkModeActive, linkDitherProgram, setDitherPaletteColors } from './dither-webgl';

/**
 * @brief Lightweight WebGL Bayer-dithered wave, ripple, and iridescent pearl surface with optional cursor dither patch.
 */
export const WebGLDitherSurface: React.FC<WebGLDitherSurfaceProps> = ({
  className,
  dotOpacity = 0.45,
  interactiveCursor = false,
  interactionTarget = null,
  maskMode = 'bottom',
  palette = 'green',
  transparentBackground = false,
  type = 'wave'
}) => {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;

    if (!canvas || !wrapper) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      powerPreference: 'low-power'
    });

    if (!gl) {
      wrapper.setAttribute('data-webgl-status', 'fallback');

      return;
    }

    const program = linkDitherProgram(gl);
    const quadBuffer = gl.createBuffer();

    if (!program || !quadBuffer) {
      if (program) gl.deleteProgram(program);
      if (quadBuffer) gl.deleteBuffer(quadBuffer);
      wrapper.setAttribute('data-webgl-status', 'fallback');

      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'a_pos');
    const uniforms = getDitherUniformLocations(gl, program);

    let isVisible = true;
    let rafId = 0;
    let simTime = 1.4;
    let lastNow = performance.now();
    let currentDpr = 1;
    let markedReady = false;

    const pointerState = {
      activeTarget: 0,
      smoothActive: 0,
      smoothX: 0.5,
      smoothY: 0.5,
      targetX: 0.5,
      targetY: 0.5
    };

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();

      currentDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const targetWidth = Math.max(1, Math.round(rect.width * currentDpr));
      const targetHeight = Math.max(1, Math.round(rect.height * currentDpr));

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (now: number) => {
      const dt = Math.min((now - lastNow) / 1000, 0.05);

      lastNow = now;

      if (!prefersReducedMotion) {
        simTime += dt;
      }

      pointerState.smoothActive += (pointerState.activeTarget - pointerState.smoothActive) * 0.16;
      pointerState.smoothX += (pointerState.targetX - pointerState.smoothX) * 0.22;
      pointerState.smoothY += (pointerState.targetY - pointerState.smoothY) * 0.22;

      syncSize();
      // Single full-screen quad writes premultiplied RGBA directly without double-multiplying alpha
      gl.disable(gl.BLEND);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(uniforms.time, simTime);
      gl.uniform1f(uniforms.devicePixelRatio, currentDpr);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform2f(uniforms.mouse, pointerState.smoothX, pointerState.smoothY);
      gl.uniform1f(uniforms.mouseActive, interactiveCursor && !prefersReducedMotion ? pointerState.smoothActive : 0);
      gl.uniform1i(uniforms.type, type === 'ripple' ? 1 : 0);
      gl.uniform1i(
        uniforms.palette,
        palette === 'iridescent' || palette === 'purple-pink' || palette === 'blue-yellow' ? 1 : 0
      );
      gl.uniform1i(uniforms.maskMode, maskMode === 'bands' ? 1 : maskMode === 'top-fade' ? 2 : 0);
      gl.uniform1i(uniforms.transparent, transparentBackground ? 1 : 0);
      gl.uniform1f(uniforms.dotOpacity, dotOpacity);
      setDitherPaletteColors(gl, uniforms, isDarkModeActive(), palette, transparentBackground);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!markedReady) {
        markedReady = true;
        wrapper.setAttribute('data-webgl-status', 'ready');
      }
    };

    const tick = (now: number) => {
      if (isVisible) {
        draw(now);
      }

      if (!prefersReducedMotion && isVisible) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      draw(performance.now());
    });

    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (!entry) return;

        isVisible = entry.isIntersecting;

        if (isVisible && !prefersReducedMotion && rafId === 0) {
          lastNow = performance.now();
          rafId = requestAnimationFrame(tick);
        } else if (!isVisible && rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );

    intersectionObserver.observe(wrapper);

    const themeObserver = new MutationObserver(() => {
      draw(performance.now());
    });

    themeObserver.observe(document.documentElement, {
      attributeFilter: ['data-color-mode'],
      attributes: true
    });

    const hostNode = interactionTarget ?? wrapper.parentElement;
    const handlePointerMove = (event: PointerEvent) => {
      if (!interactiveCursor || prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();

      if (rect.width <= 0 || rect.height <= 0) return;

      pointerState.targetX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      // Flip Y into WebGL bottom-origin UV space
      pointerState.targetY = Math.max(0, Math.min(1, 1 - (event.clientY - rect.top) / rect.height));
      pointerState.activeTarget = 1;
    };

    const handlePointerLeave = () => {
      pointerState.activeTarget = 0;
    };

    if (interactiveCursor && hostNode) {
      hostNode.addEventListener('pointermove', handlePointerMove, { passive: true });
      hostNode.addEventListener('pointerleave', handlePointerLeave);
    }

    draw(performance.now());

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      if (interactiveCursor && hostNode) {
        hostNode.removeEventListener('pointermove', handlePointerMove);
        hostNode.removeEventListener('pointerleave', handlePointerLeave);
      }
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      gl.deleteBuffer(quadBuffer);
      gl.deleteProgram(program);
    };
  }, [
    dotOpacity,
    interactionTarget,
    interactiveCursor,
    maskMode,
    palette,
    prefersReducedMotion,
    transparentBackground,
    type
  ]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden='true'
      className={clsx(styles.ditherSurfaceLayer, className)}
      data-webgl-status='loading'
    >
      <div
        className={clsx(
          styles.ditherFallback,
          transparentBackground && styles.ditherFallbackTransparent,
          palette === 'iridescent' && styles.ditherFallbackIridescent,
          palette === 'purple-pink' && styles.ditherFallbackPurplePink,
          palette === 'blue-yellow' && styles.ditherFallbackBlueYellow
        )}
      />
      <canvas ref={canvasRef} className={styles.ditherCanvas} />
    </div>
  );
};
