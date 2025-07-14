import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Переконуємося що використовується тільки App Router
  pageExtensions: ['tsx', 'ts'],
};

export default nextConfig;
