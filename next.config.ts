import type { NextConfig } from "next";

// The admin panel is served by the Laravel backend, on the same host as the content API.
const contentApiUrl = process.env.BCN_CONTENT_API_URL?.trim();
const backendOrigin = contentApiUrl
  ? new URL(contentApiUrl).origin
  : "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/admin/:path*",
        destination: `${backendOrigin}/admin/:path*`,
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.up.railway.app" },
      { protocol: "https", hostname: "**.onrender.com" },
      { protocol: "http", hostname: "127.0.0.1" },
      { protocol: "http", hostname: "localhost" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
