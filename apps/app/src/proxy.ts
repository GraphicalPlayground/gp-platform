// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { NextResponse } from 'next/server';
import { clerkMiddleware } from '@clerk/nextjs/server';
import { SeoRobots } from '@gp/seo/robots';

/**
 * @brief Runs Clerk authentication and marks app responses as non-indexable.
 */
export default clerkMiddleware(() => {
  const response = NextResponse.next();

  Object.entries(SeoRobots.noIndexHeaders()).forEach(([key, value]) => response.headers.set(key, value));

  return response;
});

/**
 * @brief Configuration for the Clerk middleware.
 */
export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)'
  ]
};
