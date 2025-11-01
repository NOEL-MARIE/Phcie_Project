import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   reactStrictMode: true,
  images: {
    unoptimized: true, // utile si tu veux charger des SVG sans passer par le pipeline Next
  },
};

export default nextConfig;
