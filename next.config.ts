import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://delafortunedemagie.chiens-de-france.com/media_cdf/photos/chiens/**"),
      new URL("https://delafortunedemagie.chiens-de-france.com/media_cdf/photos/eleveurs/230/45999/portees/**"),
      new URL("https://delafortunedemagie.chiens-de-france.com/media_cdf/photos/eleveurs/230/45999/resultats/**"),
      new URL("https://www.chiens-de-france.com/photo/eleveurs/230/45999/album/**"),
      new URL("https://www.chiens-de-france.com/photo/eleveurs/230/45999/portees/**"),
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
};

export default nextConfig;
