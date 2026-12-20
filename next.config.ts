import type { NextConfig } from "next";

const config: NextConfig = {
  // AVIF first: about half the size of WebP for the photos; Safari 16+, Chrome and Brave all take it.
  // 60 is for the hero photo only, which sits partly under a white wash; everything else keeps the default 75.
  images: { formats: ["image/avif", "image/webp"], qualities: [60, 75] },
  // The old Squarespace site lived at /home; keep its links and search results working.
  async redirects() {
    return [{ source: "/home", destination: "/", permanent: true }];
  },
};

export default config;
