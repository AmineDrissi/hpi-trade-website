import type { NextConfig } from "next";

const config: NextConfig = {
  // Static export — produces an `out/` directory of static files,
  // suitable for Cloudflare Pages (or any static host).
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,
  images: {
    // Cloudflare Pages serves static files; disable Next's image optimisation.
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["motion", "gsap", "lenis"],
  },
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
};

export default config;
