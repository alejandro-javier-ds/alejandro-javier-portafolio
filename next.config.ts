import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permiso para jalar imágenes desde Unsplash
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;