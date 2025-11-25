import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  experimental: {
    // Enable if needed
  },
  // Disable strict mode temporarily to help with debugging
  reactStrictMode: false,
  // Add empty turbopack config to silence warning
  turbopack: {},
};

export default nextConfig;
