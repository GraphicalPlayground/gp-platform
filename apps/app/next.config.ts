// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const allowedDevOrigins = process.env['ALLOWED_DEV_ORIGINS']
  ? process.env['ALLOWED_DEV_ORIGINS'].split(',').map((ip) => ip.trim())
  : ['localhost'];

const nextConfig: NextConfig = {
  allowedDevOrigins,
  compress: true,
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  async redirects() {
    return [
      { source: '/gp-engine', destination: '/gp-studios', permanent: true },
      { source: '/catalog', destination: '/technical-lessons', permanent: true }
    ];
  },
  images: {
    dangerouslyAllowLocalIP: true
  },
  reactCompiler: true,
  reactStrictMode: true,
  trailingSlash: false,
  typedRoutes: true,
  experimental: {
    optimizePackageImports: ['@gp/ui']
  },
  transpilePackages: ['@gp/ui', '@gp/fonts', '@gp/seo'],
  typescript: {
    ignoreBuildErrors: true
  }
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
