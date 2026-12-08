// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import React from 'react';
import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { auth } from '@clerk/nextjs/server';
import { SeoMetadata } from '@gp/seo/metadata';
import { Urls } from '@gp/seo/utils';

import './globals.css';

/**
 * @brief Root metadata for the app. Never indexed: this is a private, authenticated product surface.
 */
export const metadata: Metadata = SeoMetadata.for('app', { baseUrl: Urls.SubDomain('app') }).base();

/**
 * @brief This function defines the root layout for the application.
 * @param children - The child components to be rendered within the layout.
 * @returns The root layout component.
 */
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // TODO: Restore unconditional `await auth.protect()` once local Clerk sign-in is wired up.
  if (process.env['NODE_ENV'] === 'production') {
    await auth.protect();
  }

  return (
    <html className='h-full antialiased scroll-smooth' lang='en'>
      <body className='min-h-full flex flex-col scroll-smooth'>
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
