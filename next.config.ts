import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Allow the phone to load dev-only JS assets when opening the site through
  // the PC's LAN address (Next.js 16 blocks other origins by default).
  allowedDevOrigins: ["192.168.1.61", "10.100.7.12"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
