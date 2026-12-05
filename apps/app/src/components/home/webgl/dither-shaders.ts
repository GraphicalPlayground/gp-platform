// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

export const VERTEX_SHADER_SRC = /* glsl */ `
attribute vec2 a_pos;
varying vec2 v_uv;

void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Ported from brand-webgl's Bayer64 + wave/ripple + pearl gradient shaders with cursor Bayer patch support.
export const FRAGMENT_SHADER_SRC = /* glsl */ `
precision highp float;

varying vec2 v_uv;

uniform float u_time;
uniform float u_dpr;
uniform float u_dotOpacity;
uniform float u_mouseActive;
uniform int u_type;
uniform int u_palette;
uniform int u_maskMode;
uniform int u_transparent;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform vec3 u_color0;
uniform vec3 u_color1;
uniform vec3 u_dotColor;
uniform vec3 u_accentPink;
uniform vec3 u_accentYellow;
uniform vec3 u_accentGreen;
uniform vec3 u_dotPink;
uniform vec3 u_dotYellow;
uniform vec3 u_dotGreen;

float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x * 0.5 + a.y * a.y * 0.75);
}

float bayer4(vec2 a) {
  return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

float bayer8(vec2 a) {
  return bayer4(0.5 * a) * 0.25 + bayer2(a);
}

float bayer16(vec2 a) {
  return bayer8(0.5 * a) * 0.25 + bayer2(a);
}

float bayer32(vec2 a) {
  return bayer16(0.5 * a) * 0.25 + bayer2(a);
}

float bayer64(vec2 a) {
  return bayer32(0.5 * a) * 0.25 + bayer2(a);
}

void main() {
  float cell = 4.0 * max(u_dpr, 1.0);
  vec2 st = floor(gl_FragCoord.xy / cell);
  vec2 uv = st / max(u_resolution / cell, vec2(1.0));
  float aspectRatio = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 aspectUv = uv - 0.5;
  aspectUv.x *= aspectRatio;
  aspectUv += 0.5;

  float field = 0.0;
  if (u_type == 1) {
    float threshold = 0.5 + 0.5 * sin(u_time * 0.45);
    field = smoothstep(threshold - 0.5, threshold + 0.5, length(aspectUv - vec2(0.5)) * 1.1);
  } else {
    float threshold = 0.5 + 0.5 * sin(u_time * 0.34 + aspectUv.x * 2.2);
    field = smoothstep(threshold - 0.52, threshold + 0.52, aspectUv.y);
  }

  float dithering = bayer64(mod(st, 64.0));
  float dotMask = step(dithering + 0.01, field);
  float verticalFade = smoothstep(0.95, 0.0, v_uv.y);

  // Micro high-color Bayer halftone cluster (~4x4 Bayer cells) tight under the cursor
  float cursorPatch = 0.0;
  vec3 cursorPatchColor = vec3(0.0);
  if (u_mouseActive > 0.002) {
    vec2 diff = (uv - u_mouse) * vec2(aspectRatio, 1.0);
    float dist = length(diff);
    float blob = exp(-dist * dist * 1800.0) * u_mouseActive;
    // Cap below 1.0 so pixels stay crisply dithered inside the 4x4 cell footprint
    cursorPatch = step(dithering + 0.02, clamp(blob * 0.94, 0.0, 0.88));

    float waveA = 0.5 + 0.5 * sin(diff.x * 75.0 + diff.y * 55.0 + uv.x * 14.0 + u_time * 1.6);
    float waveB = 0.5 + 0.5 * cos(diff.x * 55.0 - diff.y * 80.0 - uv.y * 12.0 - u_time * 1.2);

    vec3 hiMagenta = vec3(1.0, 0.14, 0.68);
    vec3 hiGold = vec3(0.98, 0.82, 0.04);
    vec3 hiEmerald = vec3(0.02, 0.82, 0.3);
    vec3 hiCyan = vec3(0.04, 0.82, 0.94);

    cursorPatchColor = mix(hiMagenta, hiGold, waveA);
    cursorPatchColor = mix(cursorPatchColor, hiEmerald, waveB * 0.72);
    cursorPatchColor = mix(cursorPatchColor, hiCyan, smoothstep(0.008, 0.026, dist) * 0.55);
  }

  float edgeMask = smoothstep(0.88, 0.04, v_uv.y);
  if (u_maskMode == 1) {
    float topBand = smoothstep(0.68, 0.97, v_uv.y);
    float botBand = smoothstep(0.24, 0.01, v_uv.y);
    edgeMask = max(topBand, botBand);
  } else if (u_maskMode == 2) {
    float topToBottom = smoothstep(0.04, 0.94, v_uv.y);
    float centerProtection = mix(0.38, 1.0, smoothstep(0.08, 0.42, abs(v_uv.x - 0.5)));
    edgeMask = topToBottom * centerProtection;
  }

  // Keep center headline readable when cursor passes over text
  float cursorTextFade = mix(0.45, 1.0, smoothstep(0.06, 0.3, abs(v_uv.x - 0.5)));

  if (u_palette == 1) {
    float drift = u_time * 0.16;
    float p1 = smoothstep(-1.0, 1.0, sin((aspectUv.x + aspectUv.y * 1.55) * 1.8 - 0.7 + drift));
    float p2 = smoothstep(-1.0, 1.0, cos(aspectUv.x * 1.55 - aspectUv.y * 0.9 - drift * 0.7));

    vec3 washCol = mix(u_accentPink, u_accentYellow, p1);
    washCol = mix(washCol, u_accentGreen, p2 * p2 * 0.85);

    vec3 cellCol = mix(u_dotPink, u_dotYellow, p1);
    cellCol = mix(cellCol, u_dotGreen, p2 * p2 * 0.85);

    float heroWave = 0.38 + 0.32 * sin(u_time * 0.34 + aspectUv.x * 2.2 - aspectUv.y * 1.4);
    float stageDither = step(dithering + 0.01, clamp(heroWave * smoothstep(0.05, 0.95, v_uv.y), 0.0, 0.84));

    if (u_transparent == 1) {
      vec3 finalCol = mix(washCol, cellCol, stageDither);
      float baseAlpha = mix(0.14, 0.92, stageDither) * edgeMask * u_dotOpacity;
      float patchAlpha = cursorPatch * u_mouseActive * 0.92 * cursorTextFade;
      finalCol = mix(finalCol, cursorPatchColor, cursorPatch * u_mouseActive * 0.96);
      float finalAlpha = max(baseAlpha, patchAlpha);
      // Output premultiplied RGBA matching WebGL default canvas compositing
      gl_FragColor = vec4(finalCol * finalAlpha, finalAlpha);
      return;
    }

    vec3 baseBg = mix(u_color1, washCol, edgeMask * 0.75);
    vec3 finalPearl = mix(baseBg, cellCol, stageDither * edgeMask * u_dotOpacity);
    finalPearl = mix(finalPearl, cursorPatchColor, cursorPatch * u_mouseActive * 0.92 * cursorTextFade);
    gl_FragColor = vec4(finalPearl, 1.0);
    return;
  }

  if (u_transparent == 1) {
    vec3 finalCol = mix(u_dotColor, cursorPatchColor, cursorPatch * u_mouseActive * 0.96);
    float alpha = max(dotMask * edgeMask * u_dotOpacity, cursorPatch * u_mouseActive * 0.9 * cursorTextFade);
    gl_FragColor = vec4(finalCol * alpha, alpha);
    return;
  }

  vec3 gradient = mix(u_color0, u_color1, smoothstep(0.0, 1.45, v_uv.y));
  vec3 finalColor = mix(gradient, u_dotColor, dotMask * verticalFade * u_dotOpacity);
  finalColor = mix(finalColor, cursorPatchColor, cursorPatch * u_mouseActive * 0.92 * cursorTextFade);
  gl_FragColor = vec4(finalColor, 1.0);
}
`;
