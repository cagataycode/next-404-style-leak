import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Only needed for forbidden() and unauthorized()
  experimental: { authInterrupts: true },
};

export default nextConfig;
