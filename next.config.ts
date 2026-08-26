import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "repo-platform.s3.ap-southeast-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "repo-platform.s3.amazonaws.com",
      },
    ],
  },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default withNextIntl(nextConfig);
