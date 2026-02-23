/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/prompts",
  async headers() {
    return [
      {
        source: "/scripts/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "promptpush.ai",
        pathname: "/assets/images/**",
      },
      {
        protocol: "https",
        hostname: "droomdroom.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
