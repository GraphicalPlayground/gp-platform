// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { FRAGMENT_SHADER_SRC, VERTEX_SHADER_SRC } from './dither-shaders';
import type { DitherPaletteType, DitherUniformLocations } from './dither-types';

function compileDitherShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);

  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);

    return null;
  }

  return shader;
}

export function linkDitherProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const vertexShader = compileDitherShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
  const fragmentShader = compileDitherShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);

  if (!vertexShader || !fragmentShader) {
    if (vertexShader) gl.deleteShader(vertexShader);
    if (fragmentShader) gl.deleteShader(fragmentShader);

    return null;
  }

  const program = gl.createProgram();

  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);

    return null;
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);

    return null;
  }

  return program;
}

export function getDitherUniformLocations(gl: WebGLRenderingContext, program: WebGLProgram): DitherUniformLocations {
  return {
    time: gl.getUniformLocation(program, 'u_time'),
    devicePixelRatio: gl.getUniformLocation(program, 'u_dpr'),
    resolution: gl.getUniformLocation(program, 'u_resolution'),
    mouse: gl.getUniformLocation(program, 'u_mouse'),
    mouseActive: gl.getUniformLocation(program, 'u_mouseActive'),
    type: gl.getUniformLocation(program, 'u_type'),
    palette: gl.getUniformLocation(program, 'u_palette'),
    maskMode: gl.getUniformLocation(program, 'u_maskMode'),
    transparent: gl.getUniformLocation(program, 'u_transparent'),
    dotOpacity: gl.getUniformLocation(program, 'u_dotOpacity'),
    color0: gl.getUniformLocation(program, 'u_color0'),
    color1: gl.getUniformLocation(program, 'u_color1'),
    dotColor: gl.getUniformLocation(program, 'u_dotColor'),
    accentPink: gl.getUniformLocation(program, 'u_accentPink'),
    accentYellow: gl.getUniformLocation(program, 'u_accentYellow'),
    accentGreen: gl.getUniformLocation(program, 'u_accentGreen'),
    dotPink: gl.getUniformLocation(program, 'u_dotPink'),
    dotYellow: gl.getUniformLocation(program, 'u_dotYellow'),
    dotGreen: gl.getUniformLocation(program, 'u_dotGreen')
  };
}

export function isDarkModeActive(): boolean {
  if (typeof document === 'undefined') return false;

  const mode = document.documentElement.getAttribute('data-color-mode');

  if (mode === 'dark') return true;
  if (mode === 'light') return false;

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

export function setDitherPaletteColors(
  gl: WebGLRenderingContext,
  uniforms: DitherUniformLocations,
  dark: boolean,
  palette: DitherPaletteType,
  transparentBackground: boolean
): void {
  if (dark) {
    if (palette === 'purple-pink') {
      gl.uniform3f(uniforms.color0, 0.055, 0.008, 0.173); // Primer purple-9
      gl.uniform3f(uniforms.color1, 0, 0, 0);
      gl.uniform3f(uniforms.dotColor, 0.651, 0.396, 0.976); // Primer purple-3
    } else {
      gl.uniform3f(uniforms.color0, 0.051, 0.188, 0.141); // #0d3024
      gl.uniform3f(uniforms.color1, 0.024, 0.035, 0.027); // #060907
      gl.uniform3f(uniforms.dotColor, 0.137, 0.918, 0.341); // #23ea57
    }

    if (palette === 'purple-pink') {
      gl.uniform3f(uniforms.accentPink, 0.341, 0.106, 0.278); // #571b47
      gl.uniform3f(uniforms.accentYellow, 0.212, 0.125, 0.384); // #362062
      gl.uniform3f(uniforms.accentGreen, 0.282, 0.114, 0.365); // #481d5d
      gl.uniform3f(uniforms.dotPink, 0.961, 0.514, 0.788); // #f583c9
      gl.uniform3f(uniforms.dotYellow, 0.678, 0.541, 0.988); // #ad8afc
      gl.uniform3f(uniforms.dotGreen, 0.867, 0.533, 0.969); // #dd88f7
    } else if (palette === 'blue-yellow') {
      gl.uniform3f(uniforms.accentPink, 0.063, 0.165, 0.302); // #102a4d
      gl.uniform3f(uniforms.accentYellow, 0.231, 0.188, 0.063); // #3b3010
      gl.uniform3f(uniforms.accentGreen, 0.059, 0.2, 0.29); // #0f334a
      gl.uniform3f(uniforms.dotPink, 0.376, 0.647, 0.98); // #60a5fa
      gl.uniform3f(uniforms.dotYellow, 0.992, 0.878, 0.278); // #fde047
      gl.uniform3f(uniforms.dotGreen, 0.22, 0.741, 0.973); // #38bdf8
    } else {
      gl.uniform3f(uniforms.accentPink, 0.396, 0.086, 0.263); // #651643
      gl.uniform3f(uniforms.accentYellow, 0.255, 0.196, 0.0); // #413200
      gl.uniform3f(uniforms.accentGreen, 0.055, 0.259, 0.173); // #0e422c
      gl.uniform3f(uniforms.dotPink, 1.0, 0.502, 0.824); // #ff80d2
      gl.uniform3f(uniforms.dotYellow, 0.925, 1.0, 0.467); // #ecff77
      gl.uniform3f(uniforms.dotGreen, 0.373, 0.929, 0.514); // #5fed83
    }

    return;
  }

  if (palette === 'purple-pink') {
    gl.uniform3f(uniforms.color0, 0.4, 0.098, 0.882); // Primer purple-6
    gl.uniform3f(uniforms.color1, 0.941, 0.898, 1); // Primer purple-0
    gl.uniform3f(
      uniforms.dotColor,
      transparentBackground ? 0.4 : 0.784,
      transparentBackground ? 0.098 : 0.596,
      transparentBackground ? 0.882 : 0.992
    );
  } else {
    gl.uniform3f(uniforms.color0, 0.031, 0.529, 0.169); // #08872b
    gl.uniform3f(uniforms.color1, 0.949, 0.961, 0.953); // #f2f5f3
    gl.uniform3f(
      uniforms.dotColor,
      transparentBackground ? 0.031 : 0.549,
      transparentBackground ? 0.529 : 0.949,
      transparentBackground ? 0.169 : 0.651
    );
  }

  if (palette === 'purple-pink') {
    gl.uniform3f(uniforms.accentPink, 0.992, 0.847, 0.949); // #fdd8f2
    gl.uniform3f(uniforms.accentYellow, 0.925, 0.871, 1.0); // #ecdeff
    gl.uniform3f(uniforms.accentGreen, 0.973, 0.859, 0.988); // #f8dbfc
    gl.uniform3f(uniforms.dotPink, 0.878, 0.322, 0.663); // #e052a9
    gl.uniform3f(uniforms.dotYellow, 0.588, 0.408, 0.918); // #9668ea
    gl.uniform3f(uniforms.dotGreen, 0.773, 0.388, 0.859); // #c563db
  } else if (palette === 'blue-yellow') {
    gl.uniform3f(uniforms.accentPink, 0.859, 0.918, 0.996); // #dbeafe
    gl.uniform3f(uniforms.accentYellow, 0.996, 0.976, 0.765); // #fef9c3
    gl.uniform3f(uniforms.accentGreen, 0.878, 0.949, 0.996); // #e0f2fe
    gl.uniform3f(uniforms.dotPink, 0.145, 0.388, 0.922); // #2563eb
    gl.uniform3f(uniforms.dotYellow, 0.918, 0.702, 0.031); // #eab308
    gl.uniform3f(uniforms.dotGreen, 0.008, 0.518, 0.78); // #0284c7
  } else {
    gl.uniform3f(uniforms.accentPink, 1.0, 0.788, 0.949); // #ffc9f2 pink-1
    gl.uniform3f(uniforms.accentYellow, 0.992, 0.961, 0.702); // #fdf5b3 lemon-0
    gl.uniform3f(uniforms.accentGreen, 0.749, 1.0, 0.82); // #bfffd1 green-1
    gl.uniform3f(uniforms.dotPink, 0.937, 0.165, 0.643); // #ef2aa4 pink-5
    gl.uniform3f(uniforms.dotYellow, 0.882, 0.773, 0.059); // #e1c50f lemon-3
    gl.uniform3f(uniforms.dotGreen, 0.059, 0.749, 0.243); // #0fbf3e green-5
  }
}
