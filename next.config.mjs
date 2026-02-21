/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/prompts",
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
