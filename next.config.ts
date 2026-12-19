import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep metadata in the initial head for browsers and crawlers alike.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
