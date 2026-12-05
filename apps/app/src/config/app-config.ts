// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import { Urls } from '@gp/seo/utils';

export const APP_SLUG = 'app';
export const APP_BASE_URL = Urls.SubDomain(APP_SLUG);

export const AppExternalUrls = {
  community: 'https://discord.graphical-playground.com',
  developerApi: 'https://docs.graphical-playground.com/docs/api/intro',
  github: 'https://github.com/GraphicalPlayground',
  help: `${Urls.BaseUrl}/help`,
  siteMap: `${Urls.BaseUrl}/sitemap`,
  status: 'https://status.graphical-playground.com'
} as const;
