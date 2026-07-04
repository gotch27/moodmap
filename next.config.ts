import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["moodmap-henna.vercel.app", "*.vercel.app"]
    }
  }
};

export default nextConfig;
