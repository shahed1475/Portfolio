import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

const basePath = isGithubActions ? '/Portfolio' : '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  // Plain <img> tags don't get basePath added, so expose it to the page.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
