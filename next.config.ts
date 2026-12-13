import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The local preview forwards browser requests from this development host.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  turbopack: {
    root: process.cwd(),
  },
  experimental: { cpus: 2 },
  images: { qualities: [75, 95] },
};

export default nextConfig;
