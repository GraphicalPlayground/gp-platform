// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import { useTranslations } from 'next-intl';

/**
 * @brief This function renders a "Not Found" page when a requested resource is not available.
 * @returns A JSX page displaying a "Not Found" message.
 */
export default function NotFound() {
  const t = useTranslations('Pages');

  return <div>{t('notFound')}</div>;
}
