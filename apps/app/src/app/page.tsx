// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { redirect } from 'next/navigation';

/**
 * @brief Principal home page of the main application.
 * @returns Redirects to the learning catalog.
 */
export default function HomePage() {
  // TODO: Replace this redirect with the Dashboard page once it is implemented.
  redirect('/catalog');
}
