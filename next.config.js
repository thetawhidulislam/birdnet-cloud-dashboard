/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/backend/:path*",
        destination: "http://92.5.108.238:8000/:path*",
      },
    ];
  },
};

module.exports = nextConfig;