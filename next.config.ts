import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // ESLint is run separately; don't fail the production build on lint errors.
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "randomuser.me" },
      { protocol: "https", hostname: "cdn-icons-png.flaticon.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "img.clerk.com" },
    ],
  },
  // Pulls only the modules actually used out of these heavy packages instead
  // of bundling/compiling the whole library on every page that touches them.
  experimental: {
    optimizePackageImports: ["@mui/x-data-grid", "react-syntax-highlighter"],
  },
};

export default nextConfig;
