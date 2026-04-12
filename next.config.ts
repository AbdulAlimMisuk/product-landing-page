import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.genzbd.shop",
      },
    ],
  },
};

export default nextConfig;
