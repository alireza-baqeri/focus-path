import type { NextConfig } from "next";
import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

const nextConfig: NextConfig = {
  turbopack: {},
  serverExternalPackages: ["@prisma/adapter-neon", "@neondatabase/serverless", "ws"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default withPWA(nextConfig);
