

// const nextConfig = {
//   output: "export",
//   trailingSlash: true,   // 🔥 IMPORTANT
// };

// module.exports = nextConfig;



import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://ml-training-ciq2.onrender.com/:path*",
      },
      {
        source: "/auth/:path*",
        destination: "https://ml-training-ciq2.onrender.com/auth/:path*",
      },
      {
        source: "/results/:path*",
        destination: "https://ml-training-ciq2.onrender.com/results/:path*",
      },
      {
        source: "/dataset/:path*",
        destination: "https://ml-training-ciq2.onrender.com/dataset/:path*",
      },
    ];
  },
};

export default nextConfig;
