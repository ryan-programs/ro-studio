import type { NextConfig } from "next";

/**
 * PREVIEW_EXPORT=1 produces a static, server-less build used only for
 * sharing design previews during development. Cache Components is not
 * supported with static exports, so it is switched off for that build.
 * Production (Vercel) always uses the full server build.
 */
const isPreviewExport = process.env.PREVIEW_EXPORT === "1";

// Runs Tailwind on every stylesheet. Needed by both builds.
const turbopack: NextConfig["turbopack"] = {
  rules: {
    "*.css": {
      loaders: ["@tailwindcss/turbopack"],
      as: "*.css",
    },
  },
};

const nextConfig: NextConfig = isPreviewExport
  ? {
      output: "export",
      trailingSlash: true,
      images: { unoptimized: true },
      turbopack,
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
      images: {
        formats: ["image/avif", "image/webp"],
      },
      turbopack,
    };

export default nextConfig;
