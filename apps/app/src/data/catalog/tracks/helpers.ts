// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

/**
 * @brief Builds a consistent Markdown placeholder résumé for lessons awaiting standalone `.json` files.
 */
export function buildPlaceholderResume(
  title: string,
  overview: string,
  bullets: readonly string[],
  snippet: string
): string {
  const bulletLines = bullets.map((item) => `- ${item}`).join('\n');

  return [
    `## ${title}`,
    '',
    overview,
    '',
    '### Core Objectives',
    '',
    bulletLines,
    '',
    '### Reference Snippet',
    '',
    '```cpp',
    snippet,
    '```',
    '',
    '> **Placeholder Résumé:** This preview reads from the theoretical lesson `.json` `resume` field and renders via the Markdown viewer.'
  ].join('\n');
}
