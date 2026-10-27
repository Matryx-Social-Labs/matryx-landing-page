import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AVIF first (smallest for the dark, grainy app screens), WebP as the fallback.
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
