import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/downloads/:file*',
        headers: [
          { key: 'Content-Type', value: 'application/x-xpinstall' },
        ],
      },
    ];
  },
};

export default nextConfig;
