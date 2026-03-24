import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Optional: Change the basePath if you deploy to a subfolder (e.g. your-github-name.github.io/demo3-dota2-codex/)
  // basePath: '/demo3-dota2-codex',
  images: {
    unoptimized: true, // Required for static export with Next.js Image component
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.opendota.com",
      },
      {
        protocol: "https",
        hostname: "cdn.cloudflare.steamstatic.com",
      }
    ],
  },
};

export default nextConfig;
