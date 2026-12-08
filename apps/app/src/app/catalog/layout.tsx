// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import React from 'react';
import { AppShell } from '@/components/app-shell';

/**
 * @brief Shared layout wrapping catalog and module viewer routes in the reusable AppShell.
 */
export default function CatalogLayout({ children }: { readonly children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
