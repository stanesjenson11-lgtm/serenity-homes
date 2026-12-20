import type { NextConfig } from "next";

const config: NextConfig = {
  // The old Squarespace site lived at /home; keep its links and search results working.
  async redirects() {
    return [{ source: "/home", destination: "/", permanent: true }];
  },
};

export default config;
