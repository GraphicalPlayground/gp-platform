// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { NextResponse } from 'next/server';
import { clerkMiddleware } from '@clerk/nextjs/server';
import { SeoRobots } from '@gp/seo/robots';

/**
 * @brief Middleware for handling authentication and authorization using Clerk and enforcing no-index headers.
 * @details Now the middleware is resource based, forcing us to move the verification of the user to the layouts.
 */
export default clerkMiddleware(() => {
  const res = NextResponse.next();

  Object.entries(SeoRobots.noIndexHeaders()).forEach(([k, v]) => res.headers.set(k, v));

  return res;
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
