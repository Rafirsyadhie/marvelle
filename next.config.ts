import path from "node:path";
import type { NextConfig } from "next";

// `npm run build:static` writes a plain HTML/CSS/JS site to /out for any static
// host. The regular build keeps Next.js image optimisation for Vercel or Node.
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : undefined,
  images: {
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80],
    deviceSizes: [390, 640, 828, 1080, 1200, 1440, 1920, 2400],
    imageSizes: [96, 192, 320],
  },
  turbopack: { root: path.resolve(".") },
  poweredByHeader: false,
};

export default nextConfig;
