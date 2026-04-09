import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "dd.dexscreener.com" },
      { protocol: "https", hostname: "img.dexscreener.com" },
      { protocol: "https", hostname: "raw.githubusercontent.com" },
    ],
  },
  serverExternalPackages: ["@arcium-hq/client"],
};

export default nextConfig;
