// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import React from 'react';
import clsx from 'clsx';
import { Prose } from '@gp/ui/components';
import styles from './markdown-viewer.module.css';

export interface MarkdownViewerProps {
  readonly className?: string;
  readonly content: string;
}

type BlockNode =
  | { readonly kind: 'heading'; readonly level: 1 | 2 | 3 | 4; readonly text: string }
  | { readonly kind: 'code'; readonly lang: string; readonly code: string }
  | { readonly kind: 'blockquote'; readonly lines: readonly string[] }
  | { readonly kind: 'ul'; readonly items: readonly string[] }
  | { readonly kind: 'ol'; readonly items: readonly string[] }
  | { readonly kind: 'hr' }
  | { readonly kind: 'paragraph'; readonly text: string };

const INLINE_TOKEN_RE = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

function isSafeHref(rawHref: string): boolean {
  return rawHref.startsWith('/') || rawHref.startsWith('https://') || rawHref.startsWith('http://');
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(INLINE_TOKEN_RE);

  return parts.filter(Boolean).map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;

    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return <code key={key}>{part.slice(1, -1)}</code>;
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }

    if (part.startsWith('[')) {
      const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);

      if (match) {
        const label = match[1] ?? '';
        const href = (match[2] ?? '').trim();

        if (isSafeHref(href)) {
          const isExternal = href.startsWith('http://') || href.startsWith('https://');

          return (
            <a
              key={key}
              href={href}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              target={isExternal ? '_blank' : undefined}
            >
              {label}
            </a>
          );
        }

        return <React.Fragment key={key}>{label}</React.Fragment>;
      }
    }

    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

function parseMarkdownBlocks(source: string): BlockNode[] {
  const normalized = source.replace(/\r\n/g, '\n').trim();

  if (!normalized) {
    return [];
  }

  const lines = normalized.split('\n');
  const blocks: BlockNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index] ?? '';
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim() || 'text';
      const codeLines: string[] = [];

      index += 1;

      while (index < lines.length && !(lines[index] ?? '').trim().startsWith('```')) {
        codeLines.push(lines[index] ?? '');
        index += 1;
      }

      if (index < lines.length) {
        index += 1;
      }

      blocks.push({ code: codeLines.join('\n'), kind: 'code', lang });
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      blocks.push({ kind: 'hr' });
      index += 1;
      continue;
    }

    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);

    if (headingMatch) {
      const hashes = headingMatch[1] ?? '#';
      const text = headingMatch[2] ?? '';
      const level = Math.min(4, Math.max(1, hashes.length)) as 1 | 2 | 3 | 4;

      blocks.push({ kind: 'heading', level, text });
      index += 1;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];

      while (index < lines.length) {
        const current = (lines[index] ?? '').trim();

        if (!current.startsWith('>')) {
          break;
        }

        quoteLines.push(current.replace(/^>\s?/, ''));
        index += 1;
      }

      blocks.push({ kind: 'blockquote', lines: quoteLines });
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];

      while (index < lines.length) {
        const current = (lines[index] ?? '').trim();

        if (!/^[-*]\s+/.test(current)) {
          break;
        }

        items.push(current.replace(/^[-*]\s+/, ''));
        index += 1;
      }

      blocks.push({ items, kind: 'ul' });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];

      while (index < lines.length) {
        const current = (lines[index] ?? '').trim();

        if (!/^\d+\.\s+/.test(current)) {
          break;
        }

        items.push(current.replace(/^\d+\.\s+/, ''));
        index += 1;
      }

      blocks.push({ items, kind: 'ol' });
      continue;
    }

    const paragraphLines: string[] = [];

    while (index < lines.length) {
      const current = (lines[index] ?? '').trim();

      if (
        !current ||
        current.startsWith('```') ||
        current.startsWith('>') ||
        /^#{1,4}\s+/.test(current) ||
        /^[-*]\s+/.test(current) ||
        /^\d+\.\s+/.test(current) ||
        /^---+$/.test(current)
      ) {
        break;
      }

      paragraphLines.push(current);
      index += 1;
    }

    blocks.push({ kind: 'paragraph', text: paragraphLines.join(' ') });
  }

  return blocks;
}

/**
 * @brief Lightweight, XSS-safe Markdown and plain-text viewer styled with @gp/ui Prose.
 */
export const MarkdownViewer: React.FC<MarkdownViewerProps> = ({ className, content }) => {
  const blocks = parseMarkdownBlocks(content);

  return (
    <Prose enableFullWidth className={clsx(styles.viewer, className)}>
      {blocks.map((block, index) => {
        const key = `md-block-${index}`;

        switch (block.kind) {
          case 'heading': {
            if (block.level === 1) return <h2 key={key}>{renderInline(block.text, key)}</h2>;
            if (block.level === 2) return <h2 key={key}>{renderInline(block.text, key)}</h2>;
            if (block.level === 3) return <h3 key={key}>{renderInline(block.text, key)}</h3>;

            return <h4 key={key}>{renderInline(block.text, key)}</h4>;
          }
          case 'code':
            return (
              <div key={key} className={styles.codeBlock}>
                <div className={styles.codeHeader}>
                  <span className={styles.codeLang}>{block.lang}</span>
                </div>
                <pre className={styles.codePre}>
                  <code>{block.code}</code>
                </pre>
              </div>
            );
          case 'blockquote':
            return (
              <blockquote key={key}>
                {block.lines.map((quoteLine, qIdx) => (
                  <p key={`${key}-q-${qIdx}`}>{renderInline(quoteLine, `${key}-q-${qIdx}`)}</p>
                ))}
              </blockquote>
            );
          case 'ul':
            return (
              <ul key={key}>
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-li-${itemIdx}`}>{renderInline(item, `${key}-li-${itemIdx}`)}</li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={key}>
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-li-${itemIdx}`}>{renderInline(item, `${key}-li-${itemIdx}`)}</li>
                ))}
              </ol>
            );
          case 'hr':
            return <hr key={key} className={styles.rule} />;
          case 'paragraph':
            return <p key={key}>{renderInline(block.text, key)}</p>;
        }
      })}
    </Prose>
  );
};
