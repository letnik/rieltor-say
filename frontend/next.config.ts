import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Переконуємося що використовується тільки App Router
  pageExtensions: ['tsx', 'ts'],
  
  // Проксування API запитів до backend
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8000/api/:path*',
      },
    ];
  },
};

export default nextConfig;
